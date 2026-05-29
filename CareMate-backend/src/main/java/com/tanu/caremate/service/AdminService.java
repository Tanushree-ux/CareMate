package com.tanu.caremate.service;

import com.tanu.caremate.dto.*;
import com.tanu.caremate.entity.*;
import com.tanu.caremate.enums.*;
import com.tanu.caremate.repository.*;
import com.tanu.caremate.util.JWTUtil;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JWTUtil jwtUtil;
    private final NurseRepository nurseRepository;
    private final PatientRepository patientRepository;
    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final NotificationRepository notificationRepository;
    private final NurseLicenseVerificationLogRepository verificationLogRepository;

    // ===========================================================================
    // INIT — Create default admins on startup
    // ===========================================================================

    @PostConstruct
    @SuppressWarnings("unused") // ✅ FIXED: IntelliJ false positive — Spring calls this via @PostConstruct
    public void initializeAdmins() {
        createAdminIfNotExists("janasumanta59@gmail.com", "Jana8670*");
        createAdminIfNotExists("tanushreeparamanik100@gmail.com", "Anutanu@123");
    }

    private void createAdminIfNotExists(String email, String password) {
        if (!adminRepository.existsByEmail(email)) {
            AdminEntity admin = new AdminEntity();
            admin.setEmail(email);
            admin.setPassword(passwordEncoder.encode(password));
            admin.setRole(UserRole.ADMIN);
            admin.setIsActive(true);
            adminRepository.save(admin);
            log.info("Admin created: {}", email);
        }
    }

    // ===========================================================================
    // 1. AUTH
    // ===========================================================================

    public AuthResponse login(AdminLoginRequest request) {
        AdminEntity admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!admin.getIsActive()) {
            throw new RuntimeException("Admin account is deactivated");
        }
        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(admin.getEmail());
        log.info("Admin logged in: {}", admin.getEmail());
        return new AuthResponse(token, UserRole.ADMIN, admin.getEmail(), "Admin login successful");
    }

    // ===========================================================================
    // 2. NURSE MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<NurseAdminDTO> getAllNurses(Pageable pageable) {
        Page<NurseEntity> page = nurseRepository.findAll(pageable);
        return toNurseAdminPage(page);
    }
    @Transactional(readOnly = true)
    public NurseAdminDTO getNurseById(Long nurseId) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));
        return convertToNurseAdminDTO(nurse);
    }

    @Transactional(readOnly = true)
    public PageResponse<NurseAdminDTO> getNursesByVerificationStatus(NurseVerificationStatus status, Pageable pageable) {
        Page<NurseEntity> page = nurseRepository.findByVerificationStatus(status, pageable);
        return toNurseAdminPage(page);
    }


    @Transactional
    public NurseAdminDTO verifyNurse(String adminEmail, Long nurseId, AdminVerifyNurseRequest request) {
        AdminEntity admin = getAdminByEmail(adminEmail);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));

        if (nurse.getVerificationStatus() == NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Nurse is already verified");
        }

        String previousStatus = nurse.getVerificationStatus().name();

        nurse.setVerificationStatus(NurseVerificationStatus.VERIFIED);
        nurse.setVerifiedAt(LocalDateTime.now());
        nurse.setVerifiedByAdminId(admin.getId());
        nurse.setVerificationRejectionReason(null);
        nurseRepository.save(nurse);

        // ✅ FIXED: safely read remarks from request (request is now properly used)
        String remarks = (request != null && request.getRemarks() != null)
                ? request.getRemarks()
                : "License verified by admin";

        saveVerificationLog(nurse, admin.getId(), previousStatus,
                NurseVerificationStatus.VERIFIED.name(), remarks);

        notificationService_createNotification(
                nurse.getId(), UserRole.NURSE,
                NotificationType.BOOKING_ACCEPTED,
                "License Verified! 🎉",
                "Congratulations! Your nursing license has been verified. You can now receive bookings.",
                null
        );

        log.info("Nurse {} verified by admin {}", nurseId, adminEmail);
        return convertToNurseAdminDTO(nurse);
    }

    @Transactional
    public NurseAdminDTO rejectNurse(String adminEmail, Long nurseId, AdminRejectNurseRequest request) {
        AdminEntity admin = getAdminByEmail(adminEmail);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));

        String previousStatus = nurse.getVerificationStatus().name();

        nurse.setVerificationStatus(NurseVerificationStatus.REJECTED);
        nurse.setVerificationRejectionReason(request.getReason());
        nurseRepository.save(nurse);

        saveVerificationLog(nurse, admin.getId(), previousStatus,
                NurseVerificationStatus.REJECTED.name(),
                "Rejection reason: " + request.getReason());

        notificationService_createNotification(
                nurse.getId(), UserRole.NURSE,
                NotificationType.GENERAL,
                "License Verification Update",
                "Your license verification was not approved. Reason: " + request.getReason() +
                        ". Please re-submit with correct documents.",
                null
        );

        log.info("Nurse {} rejected by admin {}", nurseId, adminEmail);
        return convertToNurseAdminDTO(nurse);
    }

    @Transactional
    public NurseAdminDTO deactivateNurse(String adminEmail, Long nurseId, AdminDeactivateRequest request) {
        AdminEntity admin = getAdminByEmail(adminEmail);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));

        if (!nurse.getIsActive()) throw new RuntimeException("Nurse is already deactivated");

        nurse.setIsActive(false);
        nurseRepository.save(nurse);

        saveVerificationLog(nurse, admin.getId(), "ACTIVE", "DEACTIVATED",
                "Account deactivated. Reason: " + request.getReason());

        log.info("Nurse {} deactivated by admin {}", nurseId, adminEmail);
        return convertToNurseAdminDTO(nurse);
    }

    @Transactional
    public NurseAdminDTO activateNurse(String adminEmail, Long nurseId) {
        AdminEntity admin = getAdminByEmail(adminEmail);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));

        if (nurse.getIsActive()) throw new RuntimeException("Nurse is already active");

        nurse.setIsActive(true);
        nurseRepository.save(nurse);

        saveVerificationLog(nurse, admin.getId(), "DEACTIVATED", "ACTIVE",
                "Account reactivated by admin");

        log.info("Nurse {} activated by admin {}", nurseId, adminEmail);
        return convertToNurseAdminDTO(nurse);
    }

    @Transactional(readOnly = true)
    public List<NurseLicenseVerificationLogDTO> getNurseVerificationLogs(Long nurseId) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));
        return verificationLogRepository.findByNurseOrderByActionAtDesc(nurse)
                .stream()
                .map(this::convertToLogDTO)
                .collect(Collectors.toList());
    }

    // ===========================================================================
    // 3. PATIENT MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<PatientAdminDTO> getAllPatients(Pageable pageable) {
        Page<PatientEntity> page = patientRepository.findAll(pageable);
        return toPatientAdminPage(page);
    }

    @Transactional(readOnly = true)
    public PatientAdminDTO getPatientById(Long patientId) {
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));
        return convertToPatientAdminDTO(patient);
    }

    @Transactional(readOnly = true)
    public PageResponse<PatientAdminDTO> getPatientsByStatus(boolean isActive, Pageable pageable) {
        Page<PatientEntity> page = patientRepository.findByIsActive(isActive, pageable);
        return toPatientAdminPage(page);
    }

    @Transactional
    public PatientAdminDTO deactivatePatient(String adminEmail, Long patientId, AdminDeactivateRequest request) {
        getAdminByEmail(adminEmail);
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));

        if (!patient.getIsActive()) throw new RuntimeException("Patient is already deactivated");

        patient.setIsActive(false);
        patientRepository.save(patient);

        log.info("Patient {} deactivated by admin {}. Reason: {}", patientId, adminEmail, request.getReason());
        return convertToPatientAdminDTO(patient);
    }

    @Transactional
    public PatientAdminDTO activatePatient(String adminEmail, Long patientId) {
        getAdminByEmail(adminEmail);
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));

        if (patient.getIsActive()) throw new RuntimeException("Patient is already active");

        patient.setIsActive(true);
        patientRepository.save(patient);

        log.info("Patient {} activated by admin {}", patientId, adminEmail);
        return convertToPatientAdminDTO(patient);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getPatientBookings(Long patientId, Pageable pageable) {
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));
        Page<BookingEntity> page = bookingRepository.findByPatient(patient, pageable);
        return toBookingPage(page);
    }

    // ===========================================================================
    // 4. BOOKING MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getAllBookings(Pageable pageable) {
        Page<BookingEntity> page = bookingRepository.findAll(pageable);
        return toBookingPage(page);
    }

    @Transactional(readOnly = true)
    public BookingDTO getBookingById(Long bookingId) {
        BookingEntity booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
        return convertToBookingDTO(booking);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getBookingsByStatus(BookingStatus status, Pageable pageable) {
        Page<BookingEntity> page = bookingRepository.findByStatus(status, pageable);
        return toBookingPage(page);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getBookingsByNurse(Long nurseId, Pageable pageable) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found with ID: " + nurseId));
        Page<BookingEntity> page = bookingRepository.findByNurse(nurse, pageable);
        return toBookingPage(page);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getBookingsByPatient(Long patientId, Pageable pageable) {
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));
        Page<BookingEntity> page = bookingRepository.findByPatient(patient, pageable);
        return toBookingPage(page);
    }

    // ===========================================================================
    // 5. REVIEW MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<ReviewDTO> getAllReviews(Pageable pageable) {
        Page<ReviewEntity> page = reviewRepository.findAll(pageable);
        List<ReviewDTO> list = page.getContent().stream()
                .map(this::convertToReviewDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    @Transactional(readOnly = true)
    public ReviewDTO getReviewById(Long reviewId) {
        ReviewEntity review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found with ID: " + reviewId));
        return convertToReviewDTO(review);
    }

    @Transactional
    public void deleteReview(String adminEmail, Long reviewId) {
        getAdminByEmail(adminEmail);
        ReviewEntity review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found with ID: " + reviewId));
        reviewRepository.delete(review);
        log.info("Review {} deleted by admin {}", reviewId, adminEmail);
    }

    // ===========================================================================
    // 6. SUBSCRIPTION MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<SubscriptionDTO> getAllSubscriptions(Pageable pageable) {
        Page<SubscriptionEntity> page = subscriptionRepository.findAll(pageable);
        List<SubscriptionDTO> list = page.getContent().stream()
                .map(this::convertToSubscriptionDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    @Transactional(readOnly = true)
    public PageResponse<SubscriptionDTO> getActiveSubscriptions(Pageable pageable) {
        Page<SubscriptionEntity> page = subscriptionRepository.findByIsActiveTrue(pageable);
        List<SubscriptionDTO> list = page.getContent().stream()
                .map(this::convertToSubscriptionDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    @Transactional(readOnly = true)
    public List<SubscriptionDTO> getPatientSubscriptions(Long patientId) {
        PatientEntity patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId));
        return subscriptionRepository.findByPatientOrderByCreatedAtDesc(patient)
                .stream()
                .map(this::convertToSubscriptionDTO)
                .collect(Collectors.toList());
    }

    // ===========================================================================
    // 7. DASHBOARD & ANALYTICS
    // ===========================================================================

    @Transactional(readOnly = true)
    public AdminDashboardDTO getDashboard() {
        AdminDashboardDTO dashboard = new AdminDashboardDTO();

        // Nurse stats
        dashboard.setTotalNurses(nurseRepository.count());
        dashboard.setVerifiedNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.VERIFIED));
        dashboard.setPendingVerificationNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.PENDING_VERIFICATION));
        dashboard.setRejectedNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.REJECTED));
        dashboard.setActiveNurses(nurseRepository.countByIsActive(true));
        dashboard.setInactiveNurses(nurseRepository.countByIsActive(false));

        // Patient stats
        dashboard.setTotalPatients(patientRepository.count());
        dashboard.setActivePatients(patientRepository.countByIsActive(true));
        dashboard.setInactivePatients(patientRepository.countByIsActive(false));

        // Booking stats
        dashboard.setTotalBookings(bookingRepository.count());
        dashboard.setPendingBookings(bookingRepository.countByStatus(BookingStatus.PENDING));
        dashboard.setActiveBookings(bookingRepository.countByStatus(BookingStatus.IN_PROGRESS));
        dashboard.setCompletedBookings(bookingRepository.countByStatus(BookingStatus.COMPLETED));
        dashboard.setCancelledBookings(bookingRepository.countByStatus(BookingStatus.CANCELLED));
        dashboard.setRejectedBookings(bookingRepository.countByStatus(BookingStatus.REJECTED));

        // Revenue
        dashboard.setTotalRevenue(bookingRepository.calculateTotalPlatformRevenue());
        dashboard.setRevenueThisMonth(bookingRepository.calculateRevenueThisMonth(
                LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0)));

        // Subscription stats
        dashboard.setTotalActiveSubscriptions(subscriptionRepository.countByIsActiveTrue());
        dashboard.setStandardSubscriptions(subscriptionRepository.countByPlanAndIsActiveTrue(SubscriptionPlan.STANDARD));
        dashboard.setPlusSubscriptions(subscriptionRepository.countByPlanAndIsActiveTrue(SubscriptionPlan.PLUS));
        dashboard.setPremiumSubscriptions(subscriptionRepository.countByPlanAndIsActiveTrue(SubscriptionPlan.PREMIUM));

        // Review stats
        dashboard.setTotalReviews(reviewRepository.count());
        dashboard.setPlatformAverageRating(reviewRepository.calculatePlatformAverageRating());

        return dashboard;
    }

    @Transactional(readOnly = true)
    public AdminBookingStatsDTO getBookingStats() {
        AdminBookingStatsDTO stats = new AdminBookingStatsDTO();

        stats.setTotalBookings(bookingRepository.count());
        stats.setPendingBookings(bookingRepository.countByStatus(BookingStatus.PENDING));
        stats.setAcceptedBookings(bookingRepository.countByStatus(BookingStatus.ACCEPTED));
        stats.setActiveBookings(bookingRepository.countByStatus(BookingStatus.IN_PROGRESS));
        stats.setCompletedBookings(bookingRepository.countByStatus(BookingStatus.COMPLETED));
        stats.setCancelledBookings(bookingRepository.countByStatus(BookingStatus.CANCELLED));
        stats.setRejectedBookings(bookingRepository.countByStatus(BookingStatus.REJECTED));

        BigDecimal totalRevenue = bookingRepository.calculateTotalPlatformRevenue();
        stats.setTotalRevenue(totalRevenue);

        Long completed = stats.getCompletedBookings();
        if (completed != null && completed > 0 && totalRevenue != null) {
            stats.setAverageBookingValue(
                    totalRevenue.divide(BigDecimal.valueOf(completed), 2, RoundingMode.HALF_UP));
        } else {
            stats.setAverageBookingValue(BigDecimal.ZERO);
        }

        LocalDateTime thisMonthStart = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        LocalDateTime lastMonthStart = thisMonthStart.minusMonths(1);
        stats.setBookingsThisMonth(bookingRepository.countByCreatedAtAfter(thisMonthStart));
        stats.setBookingsLastMonth(bookingRepository.countByCreatedAtBetween(lastMonthStart, thisMonthStart));

        return stats;
    }

    @Transactional(readOnly = true)
    public AdminRevenueStatsDTO getRevenueStats() {
        AdminRevenueStatsDTO stats = new AdminRevenueStatsDTO();

        LocalDateTime thisMonthStart = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        LocalDateTime lastMonthStart = thisMonthStart.minusMonths(1);
        LocalDateTime thisYearStart = LocalDateTime.now().withDayOfYear(1).withHour(0).withMinute(0).withSecond(0);

        stats.setTotalRevenue(bookingRepository.calculateTotalPlatformRevenue());
        stats.setRevenueThisMonth(bookingRepository.calculateRevenueThisMonth(thisMonthStart));
        stats.setRevenueLastMonth(bookingRepository.calculateRevenueInRange(lastMonthStart, thisMonthStart));
        stats.setRevenueThisYear(bookingRepository.calculateRevenueThisMonth(thisYearStart));
        stats.setTotalCompletedBookings(bookingRepository.countByStatus(BookingStatus.COMPLETED));
        stats.setTotalActiveSubscriptions(subscriptionRepository.countByIsActiveTrue());

        BigDecimal totalRevenue = stats.getTotalRevenue();
        Long completed = stats.getTotalCompletedBookings();
        if (completed != null && completed > 0 && totalRevenue != null) {
            stats.setAverageBookingValue(
                    totalRevenue.divide(BigDecimal.valueOf(completed), 2, RoundingMode.HALF_UP));
        } else {
            stats.setAverageBookingValue(BigDecimal.ZERO);
        }

        return stats;
    }

    @Transactional(readOnly = true)
    public AdminNurseStatsDTO getNurseStats() {
        AdminNurseStatsDTO stats = new AdminNurseStatsDTO();
        stats.setTotalNurses(nurseRepository.count());
        stats.setVerifiedNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.VERIFIED));
        stats.setPendingVerificationNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.PENDING_VERIFICATION));
        stats.setUnderReviewNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.UNDER_REVIEW));
        stats.setRejectedNurses(nurseRepository.countByVerificationStatus(NurseVerificationStatus.REJECTED));
        stats.setActiveNurses(nurseRepository.countByIsActive(true));
        stats.setDeactivatedNurses(nurseRepository.countByIsActive(false));
        stats.setAvailableNurses(nurseRepository.countByStatusAndIsActive(NurseStatus.AVAILABLE, true));
        stats.setOnDutyNurses(nurseRepository.countByStatusAndIsActive(NurseStatus.ON_DUTY, true));
        return stats;
    }

    // ===========================================================================
    // 8. BROADCAST NOTIFICATION
    // ===========================================================================

    @Transactional
    public void broadcastNotification(String adminEmail, AdminBroadcastNotificationRequest request) {
        getAdminByEmail(adminEmail);
        String target = request.getTargetAudience().toUpperCase();

        switch (target) {
            case "NURSES" -> {
                List<NurseEntity> nurses = nurseRepository.findAll();
                nurses.forEach(n -> notificationService_createNotification(
                        n.getId(), UserRole.NURSE, NotificationType.GENERAL,
                        request.getTitle(), request.getMessage(), null));
                log.info("Broadcast sent to {} nurses by admin {}", nurses.size(), adminEmail);
            }
            case "PATIENTS" -> {
                List<PatientEntity> patients = patientRepository.findAll();
                patients.forEach(p -> notificationService_createNotification(
                        p.getId(), UserRole.PATIENT, NotificationType.GENERAL,
                        request.getTitle(), request.getMessage(), null));
                log.info("Broadcast sent to {} patients by admin {}", patients.size(), adminEmail);
            }
            case "ALL" -> {
                List<NurseEntity> nurses = nurseRepository.findAll();
                List<PatientEntity> patients = patientRepository.findAll();
                nurses.forEach(n -> notificationService_createNotification(
                        n.getId(), UserRole.NURSE, NotificationType.GENERAL,
                        request.getTitle(), request.getMessage(), null));
                patients.forEach(p -> notificationService_createNotification(
                        p.getId(), UserRole.PATIENT, NotificationType.GENERAL,
                        request.getTitle(), request.getMessage(), null));
                log.info("Broadcast sent to ALL by admin {}", adminEmail);
            }
            default -> throw new RuntimeException("Invalid targetAudience. Use: ALL, NURSES, or PATIENTS");
        }
    }

    // ===========================================================================
    // PRIVATE HELPERS
    // ===========================================================================

    @Transactional(readOnly = true)
    private AdminEntity getAdminByEmail(String email) {
        return adminRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
    }

    private void saveVerificationLog(NurseEntity nurse, Long adminId,
                                     String previousStatus, String newStatus, String remarks) {
        NurseLicenseVerificationLogEntity logEntry = new NurseLicenseVerificationLogEntity();
        logEntry.setNurse(nurse);
        logEntry.setAdminId(adminId);
        logEntry.setPreviousStatus(previousStatus);
        logEntry.setNewStatus(newStatus);
        logEntry.setRemarks(remarks);
        logEntry.setActionAt(LocalDateTime.now());
        verificationLogRepository.save(logEntry);
    }

    private void notificationService_createNotification(Long userId, UserRole role,
                                                        NotificationType type, String title,
                                                        String message, Long relatedId) {
        NotificationEntity notification = new NotificationEntity();
        notification.setUserId(userId);
        notification.setUserRole(role);
        notification.setType(type);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setRelatedEntityId(relatedId);
        notification.setIsRead(false);
        notificationRepository.save(notification);
    }

    // ---- Converters ----

    private NurseAdminDTO convertToNurseAdminDTO(NurseEntity nurse) {
        NurseAdminDTO dto = new NurseAdminDTO();
        dto.setId(nurse.getId());
        dto.setFullName(nurse.getFullName());
        dto.setMobileNo(nurse.getMobileNo());
        dto.setEmail(nurse.getEmail());
        dto.setAge(nurse.getAge());
        dto.setGender(nurse.getGender() != null ? nurse.getGender().name() : null);
        dto.setProfileImage1(nurse.getProfileImage1());
        dto.setProfileImage2(nurse.getProfileImage2());
        dto.setNurseType(nurse.getNurseType());
        dto.setEducationalQualification(nurse.getEducationalQualification());
        dto.setYearsOfExperience(nurse.getYearsOfExperience());
        dto.setAboutMe(nurse.getAboutMe());
        dto.setSpecializations(nurse.getSpecializations());
        dto.setServiceCategories(nurse.getServiceCategories());
        dto.setAvailableBookingDurations(nurse.getAvailableBookingDurations());
        dto.setStatus(nurse.getStatus());
        dto.setVerificationStatus(nurse.getVerificationStatus());
        dto.setVerificationRejectionReason(nurse.getVerificationRejectionReason());
        dto.setNursingRegistrationNumber(nurse.getNursingRegistrationNumber());
        dto.setStateNursingCouncil(nurse.getStateNursingCouncil()); // ✅ enum-to-enum, no type mismatch
        dto.setRegistrationYear(nurse.getRegistrationYear());
        dto.setNameAsPerCertificate(nurse.getNameAsPerCertificate());
        dto.setNursingCertificateImage(nurse.getNursingCertificateImage());
        dto.setSelfieWithCertificateImage(nurse.getSelfieWithCertificateImage());
        dto.setVerifiedAt(nurse.getVerifiedAt());
        dto.setVerifiedByAdminId(nurse.getVerifiedByAdminId());
        dto.setIsActive(nurse.getIsActive());
        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dto.setRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dto.setTotalReviews(reviewRepository.countByNurse(nurse).intValue());
        dto.setTotalBookings(bookingRepository.countByNurse(nurse));
        dto.setCreatedAt(nurse.getCreatedAt());
        return dto;
    }

    private PatientAdminDTO convertToPatientAdminDTO(PatientEntity patient) {
        PatientAdminDTO dto = new PatientAdminDTO();
        dto.setId(patient.getId());
        dto.setFullName(patient.getFullName());
        dto.setMobileNo(patient.getMobileNo());
        dto.setEmail(patient.getEmail());
        dto.setAge(patient.getAge());
        dto.setCategory(patient.getCategory());
        dto.setMedicalNotes(patient.getMedicalNotes());
        dto.setHospitalReportImage(patient.getHospitalReportImage());
        dto.setAddress(patient.getAddress());
        dto.setCity(patient.getCity());
        dto.setState(patient.getState());
        dto.setPincode(patient.getPincode());
        dto.setFamilyMobileNo(patient.getFamilyMobileNo());
        dto.setFamilyEmail(patient.getFamilyEmail());
        dto.setFamilyContactName(patient.getFamilyContactName());
        dto.setActiveSubscriptionId(patient.getActiveSubscriptionId());
        dto.setIsActive(patient.getIsActive());
        dto.setTotalBookings(bookingRepository.countByPatient(patient));
        dto.setCompletedBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.COMPLETED));
        dto.setCreatedAt(patient.getCreatedAt());
        return dto;
    }

    private BookingDTO convertToBookingDTO(BookingEntity booking) {
        BookingDTO dto = new BookingDTO();
        dto.setId(booking.getId());
        dto.setPatientId(booking.getPatient().getId());
        dto.setPatientName(booking.getPatient().getFullName());
        dto.setPatientEmail(booking.getPatient().getEmail());
        dto.setPatientMobile(booking.getPatient().getMobileNo());
        dto.setNurseId(booking.getNurse().getId());
        dto.setNurseName(booking.getNurse().getFullName());
        dto.setNurseEmail(booking.getNurse().getEmail());
        dto.setNurseMobile(booking.getNurse().getMobileNo());
        dto.setStartDate(booking.getStartDate());
        dto.setEndDate(booking.getEndDate());
        dto.setServiceCategory(booking.getServiceCategory());
        dto.setBookingDuration(booking.getBookingDuration());
        dto.setServiceDescription(booking.getServiceDescription());
        dto.setTotalAmount(booking.getTotalAmount());
        dto.setBaseCharge(booking.getBaseCharge());
        dto.setSubscriptionDiscount(booking.getSubscriptionCharge());
        dto.setStatus(booking.getStatus());
        dto.setPatientNotes(booking.getPatientNotes());
        dto.setNurseNotes(booking.getNurseNotes());
        dto.setCareReport(booking.getCareReport());
        dto.setAcceptedAt(booking.getAcceptedAt());
        dto.setRejectedAt(booking.getRejectedAt());
        dto.setCompletedAt(booking.getCompletedAt());
        dto.setRejectionReason(booking.getRejectionReason());
        dto.setCreatedAt(booking.getCreatedAt());
        return dto;
    }

    private ReviewDTO convertToReviewDTO(ReviewEntity review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setBookingId(review.getBooking().getId());
        dto.setPatientId(review.getPatient().getId());
        dto.setPatientName(review.getPatient().getFullName());
        dto.setNurseId(review.getNurse().getId());
        dto.setNurseName(review.getNurse().getFullName());
        dto.setRating(review.getRating());
        dto.setComment(review.getComment());
        dto.setNurseReply(review.getNurseReply());
        dto.setRepliedAt(review.getRepliedAt());
        dto.setCreatedAt(review.getCreatedAt());
        return dto;
    }

    private SubscriptionDTO convertToSubscriptionDTO(SubscriptionEntity sub) {
        SubscriptionDTO dto = new SubscriptionDTO();
        dto.setId(sub.getId());
        dto.setPatientId(sub.getPatient().getId());
        dto.setPatientName(sub.getPatient().getFullName());
        dto.setPlan(sub.getPlan());
        dto.setPlanDisplayName(sub.getPlan().getDisplayName());
        dto.setAmount(sub.getAmount());
        dto.setStartDate(sub.getStartDate());
        dto.setEndDate(sub.getEndDate());
        dto.setIsActive(sub.getIsActive());
        dto.setAutoRenew(sub.getAutoRenew());
        dto.setCancelledAt(sub.getCancelledAt());
        dto.setCreatedAt(sub.getCreatedAt());
        if (sub.getIsActive() && sub.getEndDate() != null) {
            long days = ChronoUnit.DAYS.between(java.time.LocalDate.now(), sub.getEndDate());
            dto.setDaysRemaining((int) Math.max(0, days));
        } else {
            dto.setDaysRemaining(0);
        }
        return dto;
    }

    private NurseLicenseVerificationLogDTO convertToLogDTO(NurseLicenseVerificationLogEntity logEntry) {
        NurseLicenseVerificationLogDTO dto = new NurseLicenseVerificationLogDTO();
        dto.setId(logEntry.getId());
        dto.setNurseId(logEntry.getNurse().getId());
        dto.setNurseName(logEntry.getNurse().getFullName());
        dto.setAdminId(logEntry.getAdminId());
        dto.setPreviousStatus(logEntry.getPreviousStatus());
        dto.setNewStatus(logEntry.getNewStatus());
        dto.setRemarks(logEntry.getRemarks());
        dto.setActionAt(logEntry.getActionAt());
        return dto;
    }

    private PageResponse<NurseAdminDTO> toNurseAdminPage(Page<NurseEntity> page) {
        List<NurseAdminDTO> list = page.getContent().stream()
                .map(this::convertToNurseAdminDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    private PageResponse<PatientAdminDTO> toPatientAdminPage(Page<PatientEntity> page) {
        List<PatientAdminDTO> list = page.getContent().stream()
                .map(this::convertToPatientAdminDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    private PageResponse<BookingDTO> toBookingPage(Page<BookingEntity> page) {
        List<BookingDTO> list = page.getContent().stream()
                .map(this::convertToBookingDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }
}