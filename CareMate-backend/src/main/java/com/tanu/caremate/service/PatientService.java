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
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PatientService {

    private final PatientRepository patientRepository;
    private final BookingRepository bookingRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final FavoriteNurseRepository favoriteNurseRepository;
    private final NurseRepository nurseRepository;
    private final ReviewRepository reviewRepository;
    private final NotificationRepository notificationRepository;
    private final FileStorageService fileStorageService;
    private final EmailService emailService;
    private final NotificationService notificationService;
    private final JWTUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    // ===========================================================================
    // 1. REGISTRATION & LOGIN
    // ===========================================================================

    @Transactional
    public AuthResponse register(PatientRegistrationRequest request) {
        if (patientRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        if (patientRepository.existsByMobileNo(request.getMobileNo())) {
            throw new RuntimeException("Mobile number already registered");
        }

        String reportPath = fileStorageService.storeFile(request.getHospitalReportImage(), "patients/reports");

        PatientEntity patient = new PatientEntity();
        patient.setFullName(request.getFullName());
        patient.setMobileNo(request.getMobileNo());
        patient.setEmail(request.getEmail());
        patient.setPassword(passwordEncoder.encode(request.getPassword()));
        patient.setAge(request.getAge());
        patient.setHospitalReportImage(reportPath);
        patient.setCategory(request.getCategory());
        patient.setMedicalNotes(request.getMedicalNotes());
        patient.setAddress(request.getAddress());
        patient.setCity(request.getCity());
        patient.setState(request.getState());
        patient.setPincode(request.getPincode());
        patient.setFamilyMobileNo(request.getFamilyMobileNo());
        patient.setFamilyEmail(request.getFamilyEmail());
        patient.setFamilyContactName(request.getFamilyContactName());
        patient.setRole(UserRole.PATIENT);
        patient.setIsActive(true);

        PatientEntity saved = patientRepository.save(patient);
        emailService.sendPatientRegistrationEmail(saved.getEmail(), saved.getFullName());

        String token = jwtUtil.generateToken(saved.getEmail());
        log.info("Patient registered: {}", saved.getEmail());

        return new AuthResponse(token, UserRole.PATIENT, saved.getEmail(),
                "Registration successful! You can now search and book nurses.");
    }

    public AuthResponse login(PatientLoginRequest request) {
        PatientEntity patient = patientRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!patient.getIsActive()) {
            throw new RuntimeException("Your account has been deactivated. Please contact admin.");
        }
        if (!passwordEncoder.matches(request.getPassword(), patient.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(patient.getEmail());
        log.info("Patient logged in: {}", patient.getEmail());
        return new AuthResponse(token, UserRole.PATIENT, patient.getEmail(), "Login successful");
    }

    // ===========================================================================
    // 2. PROFILE MANAGEMENT
    // ===========================================================================

    public PatientDTO getProfile(String email) {
        PatientEntity patient = getPatientByEmail(email);
        return convertToDTO(patient);
    }

    @Transactional
    public PatientDTO updateProfile(String email, PatientUpdateRequest request) {
        PatientEntity patient = getPatientByEmail(email);

        if (request.getMedicalNotes() != null) patient.setMedicalNotes(request.getMedicalNotes());
        if (request.getAddress() != null) patient.setAddress(request.getAddress());
        if (request.getCity() != null) patient.setCity(request.getCity());
        if (request.getState() != null) patient.setState(request.getState());
        if (request.getPincode() != null) patient.setPincode(request.getPincode());
        if (request.getFamilyMobileNo() != null) patient.setFamilyMobileNo(request.getFamilyMobileNo());
        if (request.getFamilyEmail() != null) patient.setFamilyEmail(request.getFamilyEmail());
        if (request.getFamilyContactName() != null) patient.setFamilyContactName(request.getFamilyContactName());
        if (request.getCategory() != null) patient.setCategory(request.getCategory());
        if (request.getAge() != null) patient.setAge(request.getAge());

        patientRepository.save(patient);
        log.info("Patient profile updated: {}", email);
        return convertToDTO(patient);
    }

    @Transactional
    public PatientDTO updateMedicalDocument(String email, MultipartFile file) {
        PatientEntity patient = getPatientByEmail(email);
        if (patient.getHospitalReportImage() != null) {
            fileStorageService.deleteFile(patient.getHospitalReportImage());
        }
        String newPath = fileStorageService.storeFile(file, "patients/reports");
        patient.setHospitalReportImage(newPath);
        patientRepository.save(patient);
        log.info("Patient medical document updated: {}", email);
        return convertToDTO(patient);
    }

    @Transactional
    public void changePassword(String email, ChangePasswordRequest request) {
        PatientEntity patient = getPatientByEmail(email);

        if (!passwordEncoder.matches(request.getCurrentPassword(), patient.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("New password and confirm password do not match");
        }
        patient.setPassword(passwordEncoder.encode(request.getNewPassword()));
        patientRepository.save(patient);
        log.info("Patient password changed: {}", email);
    }

    // ===========================================================================
    // 3. NURSE SEARCH & BROWSE
    // ===========================================================================

    public PageResponse<NursePublicProfileDTO> searchNurses(NurseSearchRequest searchRequest, Pageable pageable) {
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
                .map(this::convertToNursePublicDTO)
                .collect(Collectors.toList());

        return new PageResponse<>(nurses, nursePage.getNumber(), nursePage.getSize(),
                nursePage.getTotalElements(), nursePage.getTotalPages(), nursePage.isLast());
    }

    @Transactional(readOnly = true)
    public NursePublicProfileDTO getNurseProfile(Long nurseId) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        if (!nurse.getIsActive() || nurse.getVerificationStatus() != NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Nurse profile is not publicly available");
        }
        return convertToNursePublicDTO(nurse);
    }

    @Transactional(readOnly = true)
    public PageResponse<ReviewDTO> getNurseReviews(Long nurseId, Pageable pageable) {
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        Page<ReviewEntity> page = reviewRepository.findByNurse(nurse, pageable);
        List<ReviewDTO> reviews = page.getContent().stream()
                .map(this::convertToReviewDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(reviews, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    // ===========================================================================
    // 4. BOOKING MANAGEMENT
    // ===========================================================================

    @Transactional
    public BookingDTO createBooking(String email, PatientBookingRequest request) {
        PatientEntity patient = getPatientByEmail(email);
        NurseEntity nurse = nurseRepository.findById(request.getNurseId())
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (!nurse.getIsActive()) throw new RuntimeException("This nurse is not available");
        if (nurse.getVerificationStatus() != NurseVerificationStatus.VERIFIED) {
            throw new RuntimeException("Cannot book an unverified nurse");
        }
        if (nurse.getStatus() == NurseStatus.ON_DUTY) {
            throw new RuntimeException("This nurse is currently on duty. Please choose another nurse.");
        }
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new RuntimeException("End date cannot be before start date");
        }

        // Calculate pricing
        PricingPreviewDTO pricing = calculatePricing(patient, nurse, request.getBookingDuration(),
                request.getStartDate(), request.getEndDate());

        BookingEntity booking = new BookingEntity();
        booking.setPatient(patient);
        booking.setNurse(nurse);
        booking.setServiceCategory(request.getServiceCategory());
        booking.setBookingDuration(request.getBookingDuration());
        booking.setServiceDescription(request.getServiceDescription());
        booking.setStartDate(request.getStartDate());
        booking.setEndDate(request.getEndDate());
        booking.setTotalAmount(pricing.getFinalAmount());
        booking.setBaseCharge(pricing.getGrossAmount());
        booking.setSubscriptionCharge(pricing.getSubscriptionDiscount());
        booking.setPatientNotes(request.getPatientNotes());
        booking.setStatus(BookingStatus.PENDING);

        booking.setHoursPerDay(getHoursPerDay(request.getBookingDuration()));

        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                nurse.getId(), UserRole.NURSE,
                NotificationType.NEW_BOOKING,
                "New Booking Request",
                "You have a new booking request from " + patient.getFullName() +
                        " for " + request.getServiceCategory().name() + " starting " + request.getStartDate(),
                saved.getId()
        );

        log.info("Booking created: {} by patient: {}", saved.getId(), email);
        return convertToBookingDTO(saved);
    }
    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getMyBookings(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatient(patient, pageable);
        return convertToBookingPageResponse(page);
    }
    @Transactional(readOnly = true)
    public BookingDTO getBookingById(String email, Long bookingId) {
        PatientEntity patient = getPatientByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndPatient(bookingId, patient)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        return convertToBookingDTO(booking);
    }
    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getPendingBookings(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatientAndStatus(patient, BookingStatus.PENDING, pageable);
        return convertToBookingPageResponse(page);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getActiveBookings(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatientAndStatus(patient, BookingStatus.IN_PROGRESS, pageable);
        return convertToBookingPageResponse(page);
    }
    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getBookingHistory(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatientAndStatus(patient, BookingStatus.COMPLETED, pageable);
        return convertToBookingPageResponse(page);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getRejectedBookings(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatientAndStatus(patient, BookingStatus.REJECTED, pageable);
        return convertToBookingPageResponse(page);
    }

    @Transactional(readOnly = true)
    public PageResponse<BookingDTO> getCancelledBookings(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<BookingEntity> page = bookingRepository.findByPatientAndStatus(patient, BookingStatus.CANCELLED, pageable);
        return convertToBookingPageResponse(page);
    }

    @Transactional
    public BookingDTO cancelBooking(String email, Long bookingId, PatientBookingCancelRequest request) {
        PatientEntity patient = getPatientByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndPatient(bookingId, patient)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new RuntimeException("Cannot cancel a completed booking");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new RuntimeException("Booking is already cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        booking.setRejectionReason(request.getReason());
        BookingEntity saved = bookingRepository.save(booking);

        notificationService.createNotification(
                booking.getNurse().getId(), UserRole.NURSE,
                NotificationType.BOOKING_CANCELLED,
                "Booking Cancelled",
                "Booking from patient " + patient.getFullName() + " has been cancelled. Reason: " + request.getReason(),
                bookingId
        );

        log.info("Booking {} cancelled by patient: {}", bookingId, email);
        return convertToBookingDTO(saved);
    }

    // ===========================================================================
    // 5. PRICING PREVIEW
    // ===========================================================================

    @Transactional(readOnly = true)
    public PricingPreviewDTO getPricingPreview(String email, Long nurseId,
                                               BookingDuration duration,
                                               LocalDate startDate, LocalDate endDate) {
        PatientEntity patient = getPatientByEmail(email);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        return calculatePricing(patient, nurse, duration, startDate, endDate);
    }

    private PricingPreviewDTO calculatePricing(PatientEntity patient, NurseEntity nurse,
                                               BookingDuration duration,
                                               LocalDate startDate, LocalDate endDate) {
        long totalDays = ChronoUnit.DAYS.between(startDate, endDate) + 1;
        if (totalDays <= 0) totalDays = 1;

        // Base daily charge from PatientCategory enum
        BigDecimal baseDailyCharge = BigDecimal.valueOf(patient.getCategory().getBaseCharge());

        // Duration multiplier
        BigDecimal durationMultiplier = getDurationMultiplier(duration);

        // Gross amount
        BigDecimal grossAmount = baseDailyCharge
                .multiply(durationMultiplier)
                .multiply(BigDecimal.valueOf(totalDays));

        // Subscription discount
        SubscriptionPlan activePlan = getActiveSubscriptionPlan(patient);
        BigDecimal discountAmount = BigDecimal.ZERO;
        if (activePlan != null && activePlan.getDiscountPercent() > 0) {
            discountAmount = grossAmount
                    .multiply(BigDecimal.valueOf(activePlan.getDiscountPercent() / 100))
                    .setScale(2, RoundingMode.HALF_UP);
        }

        BigDecimal finalAmount = grossAmount.subtract(discountAmount).setScale(2, RoundingMode.HALF_UP);

        String breakdown = String.format(
                "Base charge: ₹%.0f/day × %.1f (duration) × %d days = ₹%.2f" +
                        (discountAmount.compareTo(BigDecimal.ZERO) > 0
                                ? " | Subscription discount (%.0f%%): -₹%.2f | Final: ₹%.2f"
                                : " | Final: ₹%.2f"),
                baseDailyCharge.doubleValue(),
                durationMultiplier.doubleValue(),
                totalDays,
                grossAmount.doubleValue(),
                activePlan != null ? activePlan.getDiscountPercent() : 0.0,
                discountAmount.doubleValue(),
                finalAmount.doubleValue()
        );

        PricingPreviewDTO dto = new PricingPreviewDTO();
        dto.setPatientCategory(patient.getCategory());
        dto.setBookingDuration(duration);
        dto.setStartDate(startDate);
        dto.setEndDate(endDate);
        dto.setTotalDays((int) totalDays);
        dto.setBaseDailyCharge(baseDailyCharge);
        dto.setDurationMultiplier(durationMultiplier);
        dto.setGrossAmount(grossAmount);
        dto.setSubscriptionPlan(activePlan);
        dto.setSubscriptionDiscount(discountAmount);
        dto.setFinalAmount(finalAmount);
        dto.setPricingBreakdown(breakdown);
        return dto;
    }

    @Transactional(readOnly = true)
    private BigDecimal getDurationMultiplier(BookingDuration duration) {
        return switch (duration) {
            case HOURLY -> BigDecimal.valueOf(0.08);
            case EIGHT_HOURS -> BigDecimal.valueOf(0.33);
            case TWELVE_HOURS -> BigDecimal.valueOf(0.5);
            case FULL_DAY -> BigDecimal.ONE;
            case WEEKLY -> BigDecimal.valueOf(7);
            case MONTHLY -> BigDecimal.valueOf(30);
        };
    }

    @Transactional(readOnly = true)
    private SubscriptionPlan getActiveSubscriptionPlan(PatientEntity patient) {
        if (patient.getActiveSubscriptionId() == null) return SubscriptionPlan.BASIC;
        return subscriptionRepository.findById(patient.getActiveSubscriptionId())
                .filter(s -> s.getIsActive() && s.getEndDate().isAfter(LocalDate.now()))
                .map(SubscriptionEntity::getPlan)
                .orElse(SubscriptionPlan.BASIC);
    }

    // ===========================================================================
    // 6. REVIEWS
    // ===========================================================================

    @Transactional
    public ReviewDTO submitReview(String email, Long bookingId, PatientReviewRequest request) {
        PatientEntity patient = getPatientByEmail(email);
        BookingEntity booking = bookingRepository.findByIdAndPatient(bookingId, patient)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.COMPLETED) {
            throw new RuntimeException("Can only review completed bookings");
        }
        if (reviewRepository.existsByBookingId(booking.getId())) {
            throw new RuntimeException("You have already reviewed this booking");
        }

        ReviewEntity review = new ReviewEntity();
        review.setBooking(booking);
        review.setPatient(patient);
        review.setNurse(booking.getNurse());
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        ReviewEntity saved = reviewRepository.save(review);

        notificationService.createNotification(
                booking.getNurse().getId(), UserRole.NURSE,
                NotificationType.REVIEW_RECEIVED,
                "New Review Received",
                patient.getFullName() + " gave you a " + request.getRating() + "★ rating.",
                saved.getId()
        );

        // Update nurse's average rating
        Double avgRating = reviewRepository.calculateAverageRating(booking.getNurse());
        log.info("Review submitted for booking {} by patient: {}", bookingId, email);
        return convertToReviewDTO(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<ReviewDTO> getMyReviews(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<ReviewEntity> page = reviewRepository.findByPatient(patient, pageable);
        List<ReviewDTO> reviews = page.getContent().stream()
                .map(this::convertToReviewDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(reviews, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    // ===========================================================================
    // 7. FAVOURITE NURSES
    // ===========================================================================

    @Transactional(readOnly = true)
    public List<FavouriteNurseDTO> getFavouriteNurses(String email) {
        PatientEntity patient = getPatientByEmail(email);
        return favoriteNurseRepository.findByPatientOrderByCreatedAtDesc(patient).stream()
                .map(this::convertToFavouriteDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public FavouriteNurseDTO addFavouriteNurse(String email, Long nurseId) {
        PatientEntity patient = getPatientByEmail(email);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));

        if (favoriteNurseRepository.existsByPatientAndNurse(patient, nurse)) {
            throw new RuntimeException("Nurse is already in your favourites");
        }

        FavoriteNurseEntity fav = new FavoriteNurseEntity();
        fav.setPatient(patient);
        fav.setNurse(nurse);
        FavoriteNurseEntity saved = favoriteNurseRepository.save(fav);
        log.info("Patient {} added nurse {} to favourites", email, nurseId);
        return convertToFavouriteDTO(saved);
    }

    @Transactional
    public void removeFavouriteNurse(String email, Long nurseId) {
        PatientEntity patient = getPatientByEmail(email);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        favoriteNurseRepository.deleteByPatientAndNurse(patient, nurse);
        log.info("Patient {} removed nurse {} from favourites", email, nurseId);
    }

    public boolean isFavouriteNurse(String email, Long nurseId) {
        PatientEntity patient = getPatientByEmail(email);
        NurseEntity nurse = nurseRepository.findById(nurseId)
                .orElseThrow(() -> new RuntimeException("Nurse not found"));
        return favoriteNurseRepository.existsByPatientAndNurse(patient, nurse);
    }

    // ===========================================================================
    // 8. SUBSCRIPTIONS
    // ===========================================================================

    public java.util.List<com.tanu.caremate.enums.SubscriptionPlan> getSubscriptionPlans() {
        return java.util.Arrays.asList(com.tanu.caremate.enums.SubscriptionPlan.values());
    }

    @Transactional
    public SubscriptionDTO purchaseSubscription(String email, SubscriptionPurchaseRequest request) {
        PatientEntity patient = getPatientByEmail(email);

        if (request.getPlan() == SubscriptionPlan.BASIC) {
            throw new RuntimeException("BASIC plan is free and auto-assigned. Choose STANDARD, PLUS, or PREMIUM.");
        }

        // Cancel existing active subscription
        subscriptionRepository.findByPatientAndIsActiveTrue(patient).ifPresent(existing -> {
            existing.setIsActive(false);
            existing.setCancelledAt(LocalDateTime.now());
            subscriptionRepository.save(existing);
        });

        LocalDate now = LocalDate.now();
        SubscriptionEntity subscription = new SubscriptionEntity();
        subscription.setPatient(patient);
        subscription.setPlan(request.getPlan());
        subscription.setAmount(BigDecimal.valueOf(request.getPlan().getMonthlyPrice()));
        subscription.setStartDate(now);
        subscription.setEndDate(now.plusMonths(1));
        subscription.setIsActive(true);
        subscription.setAutoRenew(request.getAutoRenew());

        SubscriptionEntity saved = subscriptionRepository.save(subscription);
        patient.setActiveSubscriptionId(saved.getId());
        patientRepository.save(patient);

        log.info("Patient {} purchased {} subscription", email, request.getPlan());
        return convertToSubscriptionDTO(saved, patient);
    }

    @Transactional(readOnly = true)
    public SubscriptionDTO getActiveSubscription(String email) {
        PatientEntity patient = getPatientByEmail(email);
        return subscriptionRepository.findByPatientAndIsActiveTrue(patient)
                .map(s -> convertToSubscriptionDTO(s, patient))
                .orElse(buildBasicSubscriptionDTO(patient));
    }

    @Transactional(readOnly = true)
    public PageResponse<SubscriptionDTO> getSubscriptionHistory(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<SubscriptionEntity> page = subscriptionRepository.findByPatientOrderByCreatedAtDesc(patient, pageable);
        List<SubscriptionDTO> list = page.getContent().stream()
                .map(s -> convertToSubscriptionDTO(s, patient))
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    @Transactional
    public SubscriptionDTO cancelSubscription(String email) {
        PatientEntity patient = getPatientByEmail(email);
        SubscriptionEntity sub = subscriptionRepository.findByPatientAndIsActiveTrue(patient)
                .orElseThrow(() -> new RuntimeException("No active subscription found"));

        sub.setIsActive(false);
        sub.setAutoRenew(false);
        sub.setCancelledAt(LocalDateTime.now());
        subscriptionRepository.save(sub);

        patient.setActiveSubscriptionId(null);
        patientRepository.save(patient);

        log.info("Patient {} cancelled subscription", email);
        return convertToSubscriptionDTO(sub, patient);
    }

    // ===========================================================================
    // 9. DASHBOARD & STATS
    // ===========================================================================

    @Transactional(readOnly = true)
    public PatientDashboardDTO getDashboard(String email) {
        PatientEntity patient = getPatientByEmail(email);

        PatientDashboardDTO dashboard = new PatientDashboardDTO();
        dashboard.setTotalBookings(bookingRepository.countByPatient(patient));
        dashboard.setActiveBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.IN_PROGRESS));
        dashboard.setCompletedBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.COMPLETED));
        dashboard.setPendingBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.PENDING));
        dashboard.setCancelledBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.CANCELLED));
        dashboard.setTotalAmountSpent(bookingRepository.calculateTotalSpend(patient));
        dashboard.setFavouriteNursesCount(favoriteNurseRepository.countByPatient(patient));
        dashboard.setUnreadNotifications(
                notificationRepository.countByUserIdAndUserRoleAndIsRead(patient.getId(), UserRole.PATIENT, false));

        // Subscription info
        subscriptionRepository.findByPatientAndIsActiveTrue(patient).ifPresentOrElse(sub -> {
            dashboard.setCurrentSubscriptionPlan(sub.getPlan());
            dashboard.setSubscriptionExpiryDate(sub.getEndDate());
            dashboard.setIsSubscriptionActive(sub.getIsActive() && sub.getEndDate().isAfter(LocalDate.now()));
        }, () -> {
            dashboard.setCurrentSubscriptionPlan(SubscriptionPlan.BASIC);
            dashboard.setIsSubscriptionActive(false);
        });

        return dashboard;
    }

    @Transactional(readOnly = true)
    public PatientBookingStatsDTO getBookingStats(String email) {
        PatientEntity patient = getPatientByEmail(email);

        PatientBookingStatsDTO stats = new PatientBookingStatsDTO();
        stats.setTotalBookings(bookingRepository.countByPatient(patient));
        stats.setPendingBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.PENDING));
        stats.setAcceptedBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.ACCEPTED));
        stats.setActiveBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.IN_PROGRESS));
        stats.setCompletedBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.COMPLETED));
        stats.setCancelledBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.CANCELLED));
        stats.setRejectedBookings(bookingRepository.countByPatientAndStatus(patient, BookingStatus.REJECTED));
        stats.setTotalAmountSpent(bookingRepository.calculateTotalSpend(patient));

        Long completed = stats.getCompletedBookings();
        if (completed != null && completed > 0 && stats.getTotalAmountSpent() != null) {
            stats.setAverageBookingCost(
                    stats.getTotalAmountSpent().divide(BigDecimal.valueOf(completed), 2, RoundingMode.HALF_UP));
        } else {
            stats.setAverageBookingCost(BigDecimal.ZERO);
        }

        // Count distinct nurses hired
        stats.setTotalNursesHired(bookingRepository.countDistinctNursesByPatient(patient).intValue());

        return stats;
    }

    // ===========================================================================
    // 10. NOTIFICATIONS
    // ===========================================================================

    @Transactional(readOnly = true)
    public PageResponse<NotificationDTO> getNotifications(String email, Pageable pageable) {
        PatientEntity patient = getPatientByEmail(email);
        Page<NotificationEntity> page = notificationRepository
                .findByUserIdAndUserRoleOrderByCreatedAtDesc(patient.getId(), UserRole.PATIENT, pageable);

        List<NotificationDTO> notifications = page.getContent().stream()
                .map(this::convertToNotificationDTO)
                .collect(Collectors.toList());

        return new PageResponse<>(notifications, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }

    @Transactional
    public void markNotificationAsRead(String email, Long notificationId) {
        PatientEntity patient = getPatientByEmail(email);
        NotificationEntity notification = notificationRepository
                .findByIdAndUserIdAndUserRole(notificationId, patient.getId(), UserRole.PATIENT)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setIsRead(true);
        notification.setReadAt(LocalDateTime.now());
        notificationRepository.save(notification);
    }

    @Transactional
    public void markAllNotificationsAsRead(String email) {
        PatientEntity patient = getPatientByEmail(email);
        Page<NotificationEntity> unread = notificationRepository
                .findByUserIdAndUserRoleAndIsReadOrderByCreatedAtDesc(
                        patient.getId(), UserRole.PATIENT, false, Pageable.unpaged());

        unread.getContent().forEach(n -> {
            n.setIsRead(true);
            n.setReadAt(LocalDateTime.now());
        });
        notificationRepository.saveAll(unread.getContent());
        log.info("All notifications marked as read for patient: {}", email);
    }

    // ===========================================================================
    // PRIVATE HELPERS
    // ===========================================================================

    @Transactional(readOnly = true)
    private PatientEntity getPatientByEmail(String email) {
        return patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
    }

    private PatientDTO convertToDTO(PatientEntity patient) {
        PatientDTO dto = new PatientDTO();
        dto.setId(patient.getId());
        dto.setFullName(patient.getFullName());
        dto.setMobileNo(patient.getMobileNo());
        dto.setEmail(patient.getEmail());
        dto.setAge(patient.getAge());
        dto.setHospitalReportImage(patient.getHospitalReportImage());
        dto.setCategory(patient.getCategory());
        dto.setMedicalNotes(patient.getMedicalNotes());
        dto.setAddress(patient.getAddress());
        dto.setCity(patient.getCity());
        dto.setState(patient.getState());
        dto.setPincode(patient.getPincode());
        dto.setFamilyMobileNo(patient.getFamilyMobileNo());
        dto.setFamilyEmail(patient.getFamilyEmail());
        dto.setFamilyContactName(patient.getFamilyContactName());
        dto.setActiveSubscriptionId(patient.getActiveSubscriptionId());
        dto.setIsActive(patient.getIsActive());
        dto.setCreatedAt(patient.getCreatedAt());
        return dto;
    }

    private NursePublicProfileDTO convertToNursePublicDTO(NurseEntity nurse) {
        NursePublicProfileDTO dto = new NursePublicProfileDTO();
        dto.setId(nurse.getId());
        dto.setFullName(nurse.getFullName());
        dto.setAge(nurse.getAge());
        dto.setGender(nurse.getGender());
        dto.setProfileImage1(nurse.getProfileImage1());
        dto.setNurseType(nurse.getNurseType());
        dto.setEducationalQualification(nurse.getEducationalQualification());
        dto.setYearsOfExperience(nurse.getYearsOfExperience());
        dto.setAboutMe(nurse.getAboutMe());
        dto.setSpecializations(nurse.getSpecializations());
        dto.setServiceCategories(nurse.getServiceCategories());
        dto.setAvailableBookingDurations(nurse.getAvailableBookingDurations());
        dto.setStatus(nurse.getStatus());
        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dto.setRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dto.setTotalReviews(reviewRepository.countByNurse(nurse).intValue());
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

    private PageResponse<BookingDTO> convertToBookingPageResponse(Page<BookingEntity> page) {
        List<BookingDTO> list = page.getContent().stream()
                .map(this::convertToBookingDTO)
                .collect(Collectors.toList());
        return new PageResponse<>(list, page.getNumber(), page.getSize(),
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

    private FavouriteNurseDTO convertToFavouriteDTO(FavoriteNurseEntity fav) {
        NurseEntity nurse = fav.getNurse();
        FavouriteNurseDTO dto = new FavouriteNurseDTO();
        dto.setId(fav.getId());
        dto.setNurseId(nurse.getId());
        dto.setNurseName(nurse.getFullName());
        dto.setNurseProfileImage(nurse.getProfileImage1());
        Double avgRating = reviewRepository.calculateAverageRating(nurse);
        dto.setNurseRating(avgRating != null ? Math.round(avgRating * 10.0) / 10.0 : 0.0);
        dto.setNurseTotalReviews(reviewRepository.countByNurse(nurse).intValue());
        dto.setNurseType(nurse.getNurseType() != null ? nurse.getNurseType().name() : null);
        dto.setNurseYearsOfExperience(nurse.getYearsOfExperience());
        dto.setNurseStatus(nurse.getStatus() != null ? nurse.getStatus().name() : null);
        dto.setAddedAt(fav.getCreatedAt());
        return dto;
    }

    private SubscriptionDTO convertToSubscriptionDTO(SubscriptionEntity sub, PatientEntity patient) {
        SubscriptionDTO dto = new SubscriptionDTO();
        dto.setId(sub.getId());
        dto.setPatientId(patient.getId());
        dto.setPatientName(patient.getFullName());
        dto.setPlan(sub.getPlan());
        dto.setPlanDisplayName(sub.getPlan().getDisplayName());
        dto.setPlanFeatures(sub.getPlan().getFeatures());
        dto.setAmount(sub.getAmount());
        dto.setStartDate(sub.getStartDate());
        dto.setEndDate(sub.getEndDate());
        dto.setIsActive(sub.getIsActive());
        dto.setAutoRenew(sub.getAutoRenew());
        dto.setCancelledAt(sub.getCancelledAt());
        dto.setCreatedAt(sub.getCreatedAt());

        if (sub.getIsActive() && sub.getEndDate() != null) {
            long days = ChronoUnit.DAYS.between(LocalDate.now(), sub.getEndDate());
            dto.setDaysRemaining((int) Math.max(0, days));
        } else {
            dto.setDaysRemaining(0);
        }
        return dto;
    }

    private SubscriptionDTO buildBasicSubscriptionDTO(PatientEntity patient) {
        SubscriptionDTO dto = new SubscriptionDTO();
        dto.setPatientId(patient.getId());
        dto.setPatientName(patient.getFullName());
        dto.setPlan(SubscriptionPlan.BASIC);
        dto.setPlanDisplayName(SubscriptionPlan.BASIC.getDisplayName());
        dto.setPlanFeatures(SubscriptionPlan.BASIC.getFeatures());
        dto.setAmount(BigDecimal.ZERO);
        dto.setIsActive(true);
        dto.setAutoRenew(false);
        dto.setDaysRemaining(0);
        return dto;
    }

    private NotificationDTO convertToNotificationDTO(NotificationEntity n) {
        return new NotificationDTO(n.getId(), n.getType(), n.getTitle(),
                n.getMessage(), n.getRelatedEntityId(),
                n.getIsRead(), n.getReadAt(), n.getCreatedAt());
    }
    @Transactional(readOnly = true)
    private int getHoursPerDay(BookingDuration duration) {
        return switch (duration) {
            case HOURLY -> 1;
            case EIGHT_HOURS -> 8;
            case TWELVE_HOURS -> 12;
            case FULL_DAY -> 24;
            case WEEKLY -> 24;
            case MONTHLY -> 24;
        };
    }
}