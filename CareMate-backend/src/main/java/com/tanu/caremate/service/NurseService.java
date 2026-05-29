package com.tanu.caremate.service;

import com.tanu.caremate.dto.*;
import com.tanu.caremate.entity.*;
import com.tanu.caremate.enums.*;
import com.tanu.caremate.repository.*;
import com.tanu.caremate.util.JWTUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NurseService {

    private final NurseRepository nurseRepository;
    private final NurseLicenseVerificationLogRepository verificationLogRepository;
    private final AvailabilityScheduleRepository scheduleRepository;
    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;
    private final NotificationRepository notificationRepository;
    private final FileStorageService fileStorageService;
    private final EmailService emailService;
    private final NotificationService notificationService;
    private final JWTUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    // ===========================================================================
    // REGISTRATION & LOGIN
    // ===========================================================================

    @Transactional
    public AuthResponse register(NurseRegistrationRequest request) {
        // Uniqueness checks
        if (nurseRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        if (nurseRepository.existsByMobileNo(request.getMobileNo())) {
            throw new RuntimeException("Mobile number already registered");
        }
        if (nurseRepository.existsByNursingRegistrationNumber(request.getNursingRegistrationNumber())) {
            throw new RuntimeException("Nursing registration number already registered. Contact support if this is an error.");
        }

        // Store images
        String profileImage1Path = fileStorageService.storeFile(request.getProfileImage1(), "nurses/profiles");
        String profileImage2Path = request.getProfileImage2() != null
                ? fileStorageService.storeFile(request.getProfileImage2(), "nurses/profiles")
                : null;
        String certificatePath = fileStorageService.storeFile(request.getNursingCertificateImage(), "nurses/certificates");
        String selfiePath = request.getSelfieWithCertificateImage() != null
                ? fileStorageService.storeFile(request.getSelfieWithCertificateImage(), "nurses/certificates")
                : null;

        NurseEntity nurse = new NurseEntity();
        nurse.setFullName(request.getFullName());
        nurse.setMobileNo(request.getMobileNo());
        nurse.setEmail(request.getEmail());
        nurse.setPassword(passwordEncoder.encode(request.getPassword()));
        nurse.setAge(request.getAge());
        nurse.setGender(request.getGender());
        nurse.setProfileImage1(profileImage1Path);
        nurse.setProfileImage2(profileImage2Path);
        nurse.setNurseType(request.getNurseType());
        nurse.setEducationalQualification(request.getEducationalQualification());
        nurse.setYearsOfExperience(request.getYearsOfExperience());

        // License info
        nurse.setNursingRegistrationNumber(request.getNursingRegistrationNumber());
        nurse.setStateNursingCouncil(request.getStateNursingCouncil());
        nurse.setRegistrationYear(request.getRegistrationYear());
        nurse.setNameAsPerCertificate(request.getNameAsPerCertificate());
        nurse.setNursingCertificateImage(certificatePath);
        nurse.setSelfieWithCertificateImage(selfiePath);
        nurse.setVerificationStatus(NurseVerificationStatus.PENDING_VERIFICATION);

        nurse.setSpecializations(request.getSpecializations());
        nurse.setServiceCategories(request.getServiceCategories());
        nurse.setAvailableBookingDurations(request.getAvailableBookingDurations());
        nurse.setAboutMe(request.getAboutMe());  // FIX: was missing
        nurse.setStatus(NurseStatus.AVAILABLE);
        nurse.setRole(UserRole.NURSE);
        nurse.setIsActive(true);

        NurseEntity savedNurse = nurseRepository.save(nurse);

        // Log verification entry
        logVerificationAction(savedNurse, null, null, NurseVerificationStatus.PENDING_VERIFICATION,
                "Nurse submitted registration with license #" + request.getNursingRegistrationNumber());

        // Send emails
        emailService.sendNurseRegistrationEmail(savedNurse.getEmail(), savedNurse.getFullName());

        String token = jwtUtil.generateToken(savedNurse.getEmail());
        log.info("Nurse registered successfully: {} | Registration# {} | Status: PENDING_VERIFICATION",
                savedNurse.getEmail(), savedNurse.getNursingRegistrationNumber());

        return new AuthResponse(token, UserRole.NURSE, savedNurse.getEmail(),
                "Registration successful! Your nursing license is under verification. " +
                        "You will be notified once verified. You can login but cannot accept bookings until verified.");
    }

    public AuthResponse login(NurseLoginRequest request) {
        NurseEntity nurse = nurseRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!nurse.getIsActive()) {
            throw new RuntimeException("Your account has been deactivated. Please contact admin.");
        }
        if (!passwordEncoder.matches(request.getPassword(), nurse.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(nurse.getEmail());
        String message = "Login successful";

        // Warn about verification status
        if (nurse.getVerificationStatus() == NurseVerificationStatus.PENDING_VERIFICATION) {
            message = "Login successful. Note: Your nursing license is still under verification. You cannot accept bookings yet.";
        } else if (nurse.getVerificationStatus() == NurseVerificationStatus.REJECTED) {
            message = "Login successful. Note: Your nursing license verification was rejected. Reason: "
                    + nurse.getVerificationRejectionReason() + ". Please resubmit via /nurse/license.";
        }

        log.info("Nurse logged in: {}", nurse.getEmail());
        return new AuthResponse(token, UserRole.NURSE, nurse.getEmail(), message);
    }

    // ===========================================================================
    // PROFILE MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public NurseDTO getProfileByEmail(String email) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        return convertToDTO(nurse);
    }

    @Transactional
    public NurseDTO updateProfile(String email, NurseUpdateRequest request) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (request.getEducationalQualification() != null) {
            nurse.setEducationalQualification(request.getEducationalQualification());
        }
        if (request.getYearsOfExperience() != null) {
            nurse.setYearsOfExperience(request.getYearsOfExperience());
        }
        if (request.getAge() != null) {
            nurse.setAge(request.getAge());
        }
        if (request.getNurseType() != null) {
            nurse.setNurseType(request.getNurseType());
        }
        if (request.getAboutMe() != null) {  // FIX: was missing
            nurse.setAboutMe(request.getAboutMe());
        }
        if (request.getSpecializations() != null && !request.getSpecializations().isEmpty()) {
            nurse.setSpecializations(request.getSpecializations());
        }
        if (request.getServiceCategories() != null && !request.getServiceCategories().isEmpty()) {
            nurse.setServiceCategories(request.getServiceCategories());
        }
        if (request.getAvailableBookingDurations() != null && !request.getAvailableBookingDurations().isEmpty()) {
            nurse.setAvailableBookingDurations(request.getAvailableBookingDurations());
        }

        nurseRepository.save(nurse);
        log.info("Nurse profile updated: {}", email);
        return convertToDTO(nurse);
    }

    @Transactional
    public NurseDTO updateStatus(String email, NurseStatus status) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (nurse.getVerificationStatus() != NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Cannot change status. Your license verification is not complete.");
        }
        nurse.setStatus(status);
        nurseRepository.save(nurse);
        log.info("Nurse status updated to {}: {}", status, email);
        return convertToDTO(nurse);
    }

    @Transactional
    public NurseDTO updateProfileImage(String email, MultipartFile image, int imageNumber) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (imageNumber != 1 && imageNumber != 2) {
            throw new RuntimeException("Invalid image number. Use 1 or 2.");
        }
        String newImagePath = fileStorageService.storeFile(image, "nurses/profiles");

        if (imageNumber == 1) {
            if (nurse.getProfileImage1() != null) {
                fileStorageService.deleteFile(nurse.getProfileImage1());
            }
            nurse.setProfileImage1(newImagePath);
        } else {
            if (nurse.getProfileImage2() != null) {
                fileStorageService.deleteFile(nurse.getProfileImage2());
            }
            nurse.setProfileImage2(newImagePath);
        }

        nurseRepository.save(nurse);
        log.info("Nurse profile image {} updated: {}", imageNumber, email);
        return convertToDTO(nurse);
    }

    // ===========================================================================
    // LICENSE MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public NurseVerificationStatusDTO getLicenseVerificationStatus(String email) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        return convertToVerificationStatusDTO(nurse);
    }

    @Transactional
    public NurseVerificationStatusDTO resubmitLicenseForVerification(String email,
                                                                     NurseLicenseUpdateRequest request) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (nurse.getVerificationStatus() == NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Your license is already verified. No resubmission needed.");
        }
        if (nurse.getVerificationStatus() == NurseVerificationStatus.UNDER_REVIEW) {
            throw new RuntimeException("Your license is currently under review. Please wait.");
        }

        if (!nurse.getNursingRegistrationNumber().equals(request.getNursingRegistrationNumber())
                && nurseRepository.existsByNursingRegistrationNumber(request.getNursingRegistrationNumber())) {
            throw new RuntimeException("This registration number is already used by another account.");
        }

        NurseVerificationStatus previousStatus = nurse.getVerificationStatus();

        nurse.setNursingRegistrationNumber(request.getNursingRegistrationNumber());
        nurse.setStateNursingCouncil(request.getStateNursingCouncil());
        nurse.setRegistrationYear(request.getRegistrationYear());
        nurse.setNameAsPerCertificate(request.getNameAsPerCertificate());
        nurse.setVerificationRejectionReason(null);
        nurse.setVerificationStatus(NurseVerificationStatus.PENDING_VERIFICATION);

        String certificatePath = fileStorageService.storeFile(request.getNursingCertificateImage(), "nurses/certificates");
        nurse.setNursingCertificateImage(certificatePath);

        if (request.getSelfieWithCertificateImage() != null) {
            String selfiePath = fileStorageService.storeFile(request.getSelfieWithCertificateImage(), "nurses/certificates");
            nurse.setSelfieWithCertificateImage(selfiePath);
        }

        nurseRepository.save(nurse);
        logVerificationAction(nurse, null, previousStatus, NurseVerificationStatus.PENDING_VERIFICATION,
                "Nurse resubmitted license for verification");

        log.info("Nurse resubmitted license for verification: {}", email);
        return convertToVerificationStatusDTO(nurse);
    }

    // ===========================================================================
    // AVAILABILITY SCHEDULE
    // ===========================================================================

    @Transactional
    public AvailabilityScheduleDTO createSchedule(String email, CreateScheduleRequest request) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (scheduleRepository.existsByNurseAndDayOfWeekAndIsActive(nurse, request.getDayOfWeek(), true)) {
            throw new RuntimeException("An active schedule already exists for " + request.getDayOfWeek() +
                    ". Delete the existing one first.");
        }
        if (request.getStartTime().isAfter(request.getEndTime())) {
            throw new RuntimeException("Start time must be before end time");
        }

        AvailabilityScheduleEntity schedule = new AvailabilityScheduleEntity();
        schedule.setNurse(nurse);
        schedule.setDayOfWeek(request.getDayOfWeek());
        schedule.setStartTime(request.getStartTime());
        schedule.setEndTime(request.getEndTime());
        schedule.setIsActive(true);

        AvailabilityScheduleEntity saved = scheduleRepository.save(schedule);
        log.info("Schedule created for nurse: {} on {}", email, request.getDayOfWeek());
        return convertToScheduleDTO(saved);
    }

    @Transactional(readOnly = true)
    public List<AvailabilityScheduleDTO> getSchedules(String email) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        return scheduleRepository.findByNurse(nurse).stream()
                .map(this::convertToScheduleDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public AvailabilityScheduleDTO updateSchedule(String email, Long scheduleId,
                                                  CreateScheduleRequest request) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        AvailabilityScheduleEntity schedule = scheduleRepository.findByIdAndNurse(scheduleId, nurse)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        if (request.getStartTime().isAfter(request.getEndTime())) {
            throw new RuntimeException("Start time must be before end time");
        }

        schedule.setDayOfWeek(request.getDayOfWeek());
        schedule.setStartTime(request.getStartTime());
        schedule.setEndTime(request.getEndTime());

        AvailabilityScheduleEntity saved = scheduleRepository.save(schedule);
        log.info("Schedule {} updated for nurse: {}", scheduleId, email);
        return convertToScheduleDTO(saved);
    }

    @Transactional
    public void deleteSchedule(String email, Long scheduleId) {
        NurseEntity nurse = nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        AvailabilityScheduleEntity schedule = scheduleRepository.findByIdAndNurse(scheduleId, nurse)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        scheduleRepository.delete(schedule);
        log.info("Schedule {} deleted for nurse: {}", scheduleId, email);
    }

    // ===========================================================================
    // BOOKING MANAGEMENT
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getAllBookings(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurse(nurse, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional(readOnly = true)
    public BookingDTO getBookingById(String email, Long bookingId) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found or not assigned to you"));
        return convertToBookingDTO(booking);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getPendingBookings(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurseAndStatus(
                nurse, BookingStatus.PENDING, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getActiveBookings(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurseAndStatus(
                nurse, BookingStatus.IN_PROGRESS, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getAcceptedBookings(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurseAndStatus(
                nurse, BookingStatus.ACCEPTED, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getBookingHistory(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurseAndStatus(
                nurse, BookingStatus.COMPLETED, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getRejectedBookings(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<BookingEntity> bookingPage = bookingRepository.findByNurseAndStatus(
                nurse, BookingStatus.REJECTED, pageable);
        return convertToBookingPageResponse(bookingPage);
    }

    @Transactional
    public BookingDTO acceptBooking(String email, Long bookingId, BookingActionRequest request) {
        NurseEntity nurse = getNurseByEmail(email);

        if (nurse.getVerificationStatus() != NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Only verified nurses can accept bookings. Your license verification status: "
                    + nurse.getVerificationStatus());
        }

        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new RuntimeException("Only PENDING bookings can be accepted. Current status: " + booking.getStatus());
        }

        booking.setStatus(BookingStatus.ACCEPTED);
        booking.setAcceptedAt(LocalDateTime.now());
        if (request != null && request.getNotes() != null) {
            booking.setNurseNotes(request.getNotes());
        }

        nurse.setStatus(NurseStatus.ON_DUTY);
        nurseRepository.save(nurse);

        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                booking.getPatient().getId(), UserRole.PATIENT,
                NotificationType.BOOKING_ACCEPTED,
                "Booking Accepted",
                "Your booking has been accepted by Nurse " + nurse.getFullName() +
                        ". Please be ready for care on " + booking.getStartDate(),
                bookingId
        );

        log.info("Booking {} accepted by nurse: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    @Transactional
    public BookingDTO rejectBooking(String email, Long bookingId, BookingActionRequest request) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new RuntimeException("Only PENDING bookings can be rejected. Current status: " + booking.getStatus());
        }
        if (request.getReason() == null || request.getReason().isBlank()) {
            throw new RuntimeException("Rejection reason is required");
        }

        booking.setStatus(BookingStatus.REJECTED);
        booking.setRejectedAt(LocalDateTime.now());
        booking.setRejectionReason(request.getReason());

        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                booking.getPatient().getId(), UserRole.PATIENT,
                NotificationType.BOOKING_REJECTED,
                "Booking Rejected",
                "Your booking was rejected by Nurse " + nurse.getFullName() +
                        ". Reason: " + request.getReason(),
                bookingId
        );

        log.info("Booking {} rejected by nurse: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    @Transactional
    public BookingDTO startBooking(String email, Long bookingId) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.ACCEPTED) {
            throw new RuntimeException("Only ACCEPTED bookings can be started. Current status: " + booking.getStatus());
        }

        booking.setStatus(BookingStatus.IN_PROGRESS);
        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                booking.getPatient().getId(), UserRole.PATIENT,
                NotificationType.BOOKING_ACCEPTED,
                "Care Started",
                "Nurse " + nurse.getFullName() + " has started your care session.",
                bookingId
        );

        log.info("Booking {} started by nurse: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    @Transactional
    public BookingDTO completeBooking(String email, Long bookingId) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.IN_PROGRESS
                && booking.getStatus() != BookingStatus.ACCEPTED) {
            throw new RuntimeException("Only IN_PROGRESS or ACCEPTED bookings can be completed.");
        }

        booking.setStatus(BookingStatus.COMPLETED);
        booking.setCompletedAt(LocalDateTime.now());

        nurse.setStatus(NurseStatus.AVAILABLE);
        nurseRepository.save(nurse);

        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                booking.getPatient().getId(), UserRole.PATIENT,
                NotificationType.BOOKING_COMPLETED,
                "Booking Completed",
                "Your care session with Nurse " + nurse.getFullName() +
                        " is complete. Please rate your experience.",
                bookingId
        );

        log.info("Booking {} completed by nurse: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    @Transactional
    public BookingDTO submitCareReport(String email, Long bookingId, CareReportRequest request) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndNurse(bookingId, nurse)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setCareReport(request.getCareReport());
        BookingEntity saved = bookingRepository.save(booking);

        log.info("Care report submitted for booking {} by nurse: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    // ===========================================================================
    // REVIEWS & RATINGS
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<ReviewDTO> getReviews(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<ReviewEntity> reviewPage = reviewRepository.findByNurse(nurse, pageable);
        List<ReviewDTO> reviews = reviewPage.getContent().stream()
                .map(this::convertToReviewDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(reviews, reviewPage.getNumber(), reviewPage.getSize(),
                reviewPage.getTotalElements(), reviewPage.getTotalPages(), reviewPage.isLast());
    }

    @Transactional(readOnly = true)
    public ReviewStatsDTO getReviewStats(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        Long totalReviews = reviewRepository.countByNurse(nurse);

        ReviewStatsDTO stats = new ReviewStatsDTO();
        stats.setAverageRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        stats.setTotalReviews(totalReviews.intValue());
        stats.setFiveStarCount(reviewRepository.countByNurseAndRating(nurse, 5).intValue());
        stats.setFourStarCount(reviewRepository.countByNurseAndRating(nurse, 4).intValue());
        stats.setThreeStarCount(reviewRepository.countByNurseAndRating(nurse, 3).intValue());
        stats.setTwoStarCount(reviewRepository.countByNurseAndRating(nurse, 2).intValue());
        stats.setOneStarCount(reviewRepository.countByNurseAndRating(nurse, 1).intValue());
        return stats;
    }

    @Transactional
    public ReviewDTO replyToReview(String email, Long reviewId, ReviewReplyRequest request) {
        NurseEntity nurse = getNurseByEmail(email);
        ReviewEntity review = reviewRepository.findByIdAndNurse(reviewId, nurse)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        if (review.getNurseReply() != null && !review.getNurseReply().isBlank()) {
            throw new RuntimeException("You have already replied to this review. Edit is not allowed.");
        }

        review.setNurseReply(request.getReply());
        review.setRepliedAt(LocalDateTime.now());
        ReviewEntity saved = reviewRepository.save(review);
        log.info("Nurse {} replied to review {}", email, reviewId);
        return convertToReviewDTO(saved);
    }

    // ===========================================================================
    // DASHBOARD & ANALYTICS
    // ===========================================================================

    @Transactional(readOnly = true)
    public NurseDashboardDTO getDashboard(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        NurseDashboardDTO dashboard = new NurseDashboardDTO();
        dashboard.setTotalBookings(bookingRepository.countByNurse(nurse));
        dashboard.setActiveBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.IN_PROGRESS));
        dashboard.setCompletedBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.COMPLETED));
        dashboard.setPendingBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.PENDING));
        dashboard.setTotalEarnings(bookingRepository.calculateTotalEarnings(nurse));

        LocalDateTime firstDayOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        dashboard.setMonthlyEarnings(bookingRepository.calculateEarningsSince(nurse, firstDayOfMonth));

        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dashboard.setAverageRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dashboard.setTotalReviews(reviewRepository.countByNurse(nurse).intValue());
        dashboard.setUnreadNotifications(
                notificationRepository.countByUserIdAndUserRoleAndIsRead(nurse.getId(), UserRole.NURSE, false));

        return dashboard;
    }

    @Transactional(readOnly = true)
    public BookingStatsDTO getBookingStats(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        BookingStatsDTO stats = new BookingStatsDTO();
        stats.setTotalBookings(bookingRepository.countByNurse(nurse));
        stats.setPendingBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.PENDING));
        stats.setAcceptedBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.ACCEPTED));
        stats.setRejectedBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.REJECTED));
        stats.setCompletedBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.COMPLETED));
        stats.setCancelledBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.CANCELLED));
        stats.setActiveBookings(bookingRepository.countByNurseAndStatus(nurse, BookingStatus.IN_PROGRESS));

        long totalDecided = stats.getAcceptedBookings() + stats.getCompletedBookings() + stats.getRejectedBookings();
        if (totalDecided > 0) {
            long accepted = stats.getAcceptedBookings() + stats.getCompletedBookings();
            stats.setAcceptanceRate(Math.round(((double) accepted / totalDecided) * 1000.0) / 10.0);
        } else {
            stats.setAcceptanceRate(0.0);
        }

        long totalAccepted = stats.getAcceptedBookings() + stats.getCompletedBookings();
        if (totalAccepted > 0) {
            stats.setCompletionRate(Math.round(
                    (stats.getCompletedBookings().doubleValue() / totalAccepted) * 1000.0) / 10.0);
        } else {
            stats.setCompletionRate(0.0);
        }

        return stats;
    }

    // ===========================================================================
    // EARNINGS & PAYMENTS
    // ===========================================================================

    @Transactional(readOnly = true)
    public EarningsDTO getTotalEarnings(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime startOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        LocalDateTime startOfWeek = now.minusDays(7);
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();

        EarningsDTO earnings = new EarningsDTO();
        earnings.setTotalEarnings(bookingRepository.calculateTotalEarnings(nurse));
        earnings.setMonthlyEarnings(bookingRepository.calculateEarningsSince(nurse, startOfMonth));
        earnings.setWeeklyEarnings(bookingRepository.calculateEarningsSince(nurse, startOfWeek));
        earnings.setDailyEarnings(bookingRepository.calculateEarningsSince(nurse, startOfDay));

        Long totalCompleted = bookingRepository.countByNurseAndStatus(nurse, BookingStatus.COMPLETED);
        earnings.setTotalCompletedBookings(totalCompleted.intValue());

        Long monthlyCompleted = bookingRepository.countByNurseAndStatusAndCompletedAtAfter(
                nurse, BookingStatus.COMPLETED, startOfMonth);
        earnings.setMonthlyCompletedBookings(monthlyCompleted.intValue());

        if (totalCompleted > 0 && earnings.getTotalEarnings().compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal avgValue = earnings.getTotalEarnings().divide(
                    BigDecimal.valueOf(totalCompleted), 2, java.math.RoundingMode.HALF_UP);
            earnings.setAverageBookingValue(avgValue);
        } else {
            earnings.setAverageBookingValue(BigDecimal.ZERO);
        }
        return earnings;
    }

    @Transactional(readOnly = true)
    public List<MonthlyEarningsDTO> getMonthlyEarnings(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        List<MonthlyEarningsDTO> monthlyEarnings = new java.util.ArrayList<>();
        LocalDate currentDate = LocalDate.now();

        for (int i = 11; i >= 0; i--) {
            LocalDate monthDate = currentDate.minusMonths(i);
            LocalDateTime startOfMonth = monthDate.withDayOfMonth(1).atStartOfDay();
            LocalDateTime endOfMonth = monthDate.withDayOfMonth(monthDate.lengthOfMonth())
                    .atTime(23, 59, 59);

            BigDecimal earnings = bookingRepository.calculateEarningsInRange(nurse, startOfMonth, endOfMonth);
            Long bookingsCount = bookingRepository.countByNurseAndStatusAndCompletedAtBetween(
                    nurse, BookingStatus.COMPLETED, startOfMonth, endOfMonth);

            MonthlyEarningsDTO dto = new MonthlyEarningsDTO();
            dto.setMonth(monthDate.getMonth().toString() + " " + monthDate.getYear());
            dto.setYear(monthDate.getYear());
            dto.setMonthNumber(monthDate.getMonthValue());
            dto.setEarnings(earnings != null ? earnings : BigDecimal.ZERO);
            dto.setBookingsCompleted(bookingsCount.intValue());
            monthlyEarnings.add(dto);
        }
        return monthlyEarnings;
    }

    @Transactional(readOnly = true)
    public EarningsBreakdownDTO getEarningsBreakdown(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        List<MonthlyEarningsDTO> monthlyBreakdown = getMonthlyEarnings(email);
        BigDecimal totalEarnings = bookingRepository.calculateTotalEarnings(nurse);

        MonthlyEarningsDTO highest = monthlyBreakdown.stream()
                .max((a, b) -> a.getEarnings().compareTo(b.getEarnings()))
                .orElse(new MonthlyEarningsDTO());

        EarningsBreakdownDTO breakdown = new EarningsBreakdownDTO();
        breakdown.setTotalEarnings(totalEarnings);
        breakdown.setMonthlyBreakdown(monthlyBreakdown);
        breakdown.setHighestMonthEarnings(highest.getEarnings());
        breakdown.setHighestEarningMonth(highest.getMonth());
        return breakdown;
    }

    // ===========================================================================
    // NOTIFICATIONS
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<NotificationDTO> getNotifications(String email, Pageable pageable) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<NotificationEntity> notificationPage = notificationRepository
                .findByUserIdAndUserRoleOrderByCreatedAtDesc(nurse.getId(), UserRole.NURSE, pageable);

        List<NotificationDTO> notifications = notificationPage.getContent().stream()
                .map(this::convertToNotificationDTO)
                .collect(Collectors.toList());

        return new PageResponse<>(notifications, notificationPage.getNumber(), notificationPage.getSize(),
                notificationPage.getTotalElements(), notificationPage.getTotalPages(), notificationPage.isLast());
    }

    @Transactional
    public void markNotificationAsRead(String email, Long notificationId) {
        NurseEntity nurse = getNurseByEmail(email);
        NotificationEntity notification = notificationRepository
                .findByIdAndUserIdAndUserRole(notificationId, nurse.getId(), UserRole.NURSE)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setIsRead(true);
        notification.setReadAt(LocalDateTime.now());
        notificationRepository.save(notification);
    }

    @Transactional
    public void markAllNotificationsAsRead(String email) {
        NurseEntity nurse = getNurseByEmail(email);
        Page<NotificationEntity> unread = notificationRepository
                .findByUserIdAndUserRoleAndIsReadOrderByCreatedAtDesc(
                        nurse.getId(), UserRole.NURSE, false, Pageable.unpaged());

        unread.getContent().forEach(n -> {
            n.setIsRead(true);
            n.setReadAt(LocalDateTime.now());
        });
        notificationRepository.saveAll(unread.getContent());
        log.info("All notifications marked as read for nurse: {}", email);
    }

    // ===========================================================================
    // PUBLIC SEARCH (for patient-side browsing)
    // ===========================================================================

    public PageResponse<NursePublicProfileDTO> searchAvailableNurses(
            NurseSearchRequest searchRequest, Pageable pageable) {

        Page<NurseEntity> nursePage;

        if (searchRequest.getServiceCategory() != null) {
            nursePage = nurseRepository.findByServiceCategory(searchRequest.getServiceCategory(), pageable);
        } else if (searchRequest.getPatientCategory() != null) {
            nursePage = nurseRepository.findByPatientCategorySpecialization(searchRequest.getPatientCategory(), pageable);
        } else if (searchRequest.getBookingDuration() != null) {
            nursePage = nurseRepository.findByBookingDuration(searchRequest.getBookingDuration(), pageable);
        } else {
            nursePage = nurseRepository.searchAvailableNurses(
                    searchRequest.getStatus() != null ? searchRequest.getStatus() : NurseStatus.AVAILABLE,
                    searchRequest.getNurseType(),
                    searchRequest.getGender(),
                    searchRequest.getMinExperience(),
                    pageable
            );
        }

        List<NursePublicProfileDTO> nurses = nursePage.getContent().stream()
                .filter(n -> {
                    if (searchRequest.getMinRating() != null) {
                        Double rating = reviewRepository.calculateAverageRating(n);
                        return rating != null && rating >= searchRequest.getMinRating();
                    }
                    return true;
                })
                .map(this::convertToPublicProfileDTO)
                .collect(Collectors.toList());

        return new PageResponse<>(nurses, nursePage.getNumber(), nursePage.getSize(),
                nursePage.getTotalElements(), nursePage.getTotalPages(), nursePage.isLast());
    }

    @Transactional(readOnly = true)
    public NursePublicProfileDTO getNursePublicProfile(Long nurseId) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        if (!nurse.getIsActive() || nurse.getVerificationStatus() != NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Nurse profile is not publicly available");
        }
        return convertToPublicProfileDTO(nurse);
    }

    // ===========================================================================
    // PRIVATE HELPERS
    // ===========================================================================

    @Transactional(readOnly = true)
    private NurseEntity getNurseByEmail(String email) {
        return nurseRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
    }

    private void logVerificationAction(NurseEntity nurse, Long adminId,
                                       NurseVerificationStatus previousStatus, NurseVerificationStatus newStatus, String remarks) {
        NurseLicenseVerificationLogEntity log = new NurseLicenseVerificationLogEntity();
        log.setNurse(nurse);
        log.setAdminId(adminId);
        log.setPreviousStatus(previousStatus != null ? previousStatus.name() : newStatus.name());
        log.setNewStatus(newStatus.name());
        log.setRemarks(remarks);
        verificationLogRepository.save(log);
    }

    private NurseDTO convertToDTO(NurseEntity nurse) {
        NurseDTO dto = new NurseDTO();
        dto.setId(nurse.getId());
        dto.setFullName(nurse.getFullName());
        dto.setMobileNo(nurse.getMobileNo());
        dto.setEmail(nurse.getEmail());
        dto.setAge(nurse.getAge());
        dto.setGender(nurse.getGender());
        dto.setProfileImage1(nurse.getProfileImage1());
        dto.setProfileImage2(nurse.getProfileImage2());
        dto.setNurseType(nurse.getNurseType());
        dto.setEducationalQualification(nurse.getEducationalQualification());
        dto.setYearsOfExperience(nurse.getYearsOfExperience());
        dto.setNursingRegistrationNumber(nurse.getNursingRegistrationNumber());
        dto.setStateNursingCouncil(nurse.getStateNursingCouncil());
        dto.setRegistrationYear(nurse.getRegistrationYear());
        dto.setNameAsPerCertificate(nurse.getNameAsPerCertificate());
        dto.setVerificationStatus(nurse.getVerificationStatus());
        dto.setVerificationRejectionReason(nurse.getVerificationRejectionReason());
        dto.setVerifiedAt(nurse.getVerifiedAt());
        dto.setSpecializations(nurse.getSpecializations());
        dto.setServiceCategories(nurse.getServiceCategories());
        dto.setAvailableBookingDurations(nurse.getAvailableBookingDurations());
        dto.setAboutMe(nurse.getAboutMe());  // FIX: was missing from convertToDTO
        dto.setStatus(nurse.getStatus());
        dto.setIsActive(nurse.getIsActive());
        dto.setCreatedAt(nurse.getCreatedAt());

        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dto.setRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dto.setTotalReviews(reviewRepository.countByNurse(nurse).intValue());
        return dto;
    }

    private NursePublicProfileDTO convertToPublicProfileDTO(NurseEntity nurse) {
        NursePublicProfileDTO dto = new NursePublicProfileDTO();
        dto.setId(nurse.getId());
        dto.setFullName(nurse.getFullName());
        dto.setAge(nurse.getAge());
        dto.setGender(nurse.getGender());
        dto.setProfileImage1(nurse.getProfileImage1());
        dto.setNurseType(nurse.getNurseType());
        dto.setEducationalQualification(nurse.getEducationalQualification());
        dto.setYearsOfExperience(nurse.getYearsOfExperience());
        dto.setAboutMe(nurse.getAboutMe());  // FIX: was missing from public profile
        dto.setSpecializations(nurse.getSpecializations());
        dto.setServiceCategories(nurse.getServiceCategories());
        dto.setAvailableBookingDurations(nurse.getAvailableBookingDurations());
        dto.setStatus(nurse.getStatus());

        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dto.setRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dto.setTotalReviews(reviewRepository.countByNurse(nurse).intValue());
        return dto;
    }

    private NurseVerificationStatusDTO convertToVerificationStatusDTO(NurseEntity nurse) {
        NurseVerificationStatusDTO dto = new NurseVerificationStatusDTO();
        dto.setNurseId(nurse.getId());
        dto.setFullName(nurse.getFullName());
        dto.setEmail(nurse.getEmail());
        dto.setMobileNo(nurse.getMobileNo());
        dto.setNurseType(nurse.getNurseType());
        dto.setEducationalQualification(nurse.getEducationalQualification());
        dto.setNursingRegistrationNumber(nurse.getNursingRegistrationNumber());
        dto.setStateNursingCouncil(nurse.getStateNursingCouncil());
        dto.setRegistrationYear(nurse.getRegistrationYear());
        dto.setNameAsPerCertificate(nurse.getNameAsPerCertificate());
        dto.setNursingCertificateImageUrl(nurse.getNursingCertificateImage());
        dto.setSelfieWithCertificateImageUrl(nurse.getSelfieWithCertificateImage());
        dto.setVerificationStatus(nurse.getVerificationStatus());
        dto.setVerificationRejectionReason(nurse.getVerificationRejectionReason());
        dto.setVerifiedAt(nurse.getVerifiedAt());
        dto.setVerifiedByAdminId(nurse.getVerifiedByAdminId());
        dto.setSubmittedAt(nurse.getCreatedAt());
        return dto;
    }

    private AvailabilityScheduleDTO convertToScheduleDTO(AvailabilityScheduleEntity schedule) {
        return new AvailabilityScheduleDTO(
                schedule.getId(), schedule.getDayOfWeek(), schedule.getStartTime(),
                schedule.getEndTime(), schedule.getIsActive(), schedule.getCreatedAt()
        );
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

    private PageResponse<BookingDTO> convertToBookingPageResponse(Page<BookingEntity> page) {
        List<BookingDTO> bookings = page.getContent().stream()
                .map(this::convertToBookingDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(bookings, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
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

    private NotificationDTO convertToNotificationDTO(NotificationEntity notification) {
        return new NotificationDTO(
                notification.getId(), notification.getType(), notification.getTitle(),
                notification.getMessage(), notification.getRelatedEntityId(),
                notification.getIsRead(), notification.getReadAt(), notification.getCreatedAt()
        );
    }
}