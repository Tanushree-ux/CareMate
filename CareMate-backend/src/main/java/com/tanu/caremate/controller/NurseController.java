package com.tanu.caremate.controller;

import com.tanu.caremate.dto.*;
import com.tanu.caremate.service.NurseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/nurse")
@RequiredArgsConstructor
@Tag(name = "Nurse / Caretaker", description = "Nurse registration, profile, bookings, earnings and analytics")
@SecurityRequirement(name = "Bearer Authentication")
public class NurseController {

    private final NurseService nurseService;

    // ===========================================================================
    // 1. AUTHENTICATION
    // ===========================================================================

    /**
     * POST /api/nurse/register
     * Public endpoint. Multipart form. Submits license for admin verification.
     */
    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(
            summary = "Register as Nurse",
            description = "Register with profile images + nursing license certificate. " +
                    "Account is created but PENDING_VERIFICATION until admin approves the license."
    )
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @ModelAttribute NurseRegistrationRequest request) {
        try {
            AuthResponse response = nurseService.register(request);
            return ResponseEntity.ok(new ApiResponse<>(true, response.getMessage(), response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * POST /api/nurse/login
     */
    @PostMapping("/login")
    @Operation(
            summary = "Nurse Login",
            description = "Login with email and password. Response includes verification status message."
    )
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody NurseLoginRequest request) {
        try {
            AuthResponse response = nurseService.login(request);
            return ResponseEntity.ok(new ApiResponse<>(true, response.getMessage(), response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 2. PROFILE MANAGEMENT
    // ===========================================================================

    /**
     * GET /api/nurse/profile
     */
    @GetMapping("/profile")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get My Profile", description = "Returns full nurse profile including verification status")
    public ResponseEntity<ApiResponse<NurseDTO>> getProfile(Authentication authentication) {
        try {
            NurseDTO nurse = nurseService.getProfileByEmail(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Profile retrieved successfully", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PUT /api/nurse/profile
     */
    @PutMapping("/profile")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Update Profile",
            description = "Update educational qualification, years of experience, age, nurse type, specializations. " +
                    "License fields require resubmission via /nurse/license."
    )
    public ResponseEntity<ApiResponse<NurseDTO>> updateProfile(
            Authentication authentication,
            @Valid @RequestBody NurseUpdateRequest request) {
        try {
            NurseDTO nurse = nurseService.updateProfile(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Profile updated successfully", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PUT /api/nurse/profile/status
     */
    @PutMapping("/profile/status")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Update Availability Status",
            description = "Set status to AVAILABLE, UNAVAILABLE, or ON_DUTY. Only VERIFIED nurses can change status."
    )
    public ResponseEntity<ApiResponse<NurseDTO>> updateStatus(
            Authentication authentication,
            @Valid @RequestBody StatusUpdateRequest request) {
        try {
            NurseDTO nurse = nurseService.updateStatus(authentication.getName(), request.getStatus());
            return ResponseEntity.ok(new ApiResponse<>(true, "Status updated to " + request.getStatus(), nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * POST /api/nurse/profile/image
     */
    @PostMapping(value = "/profile/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Update Profile Image", description = "imageNumber: 1 or 2")
    public ResponseEntity<ApiResponse<NurseDTO>> updateProfileImage(
            Authentication authentication,
            @RequestParam("image") MultipartFile image,
            @RequestParam("imageNumber") int imageNumber) {
        try {
            NurseDTO nurse = nurseService.updateProfileImage(authentication.getName(), image, imageNumber);
            return ResponseEntity.ok(new ApiResponse<>(true, "Profile image " + imageNumber + " updated successfully", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 3. LICENSE VERIFICATION
    // ===========================================================================

    /**
     * GET /api/nurse/license
     */
    @GetMapping("/license")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Get License Verification Status",
            description = "Returns current verification status, rejection reason if any, and submitted license details"
    )
    public ResponseEntity<ApiResponse<NurseVerificationStatusDTO>> getLicenseStatus(
            Authentication authentication) {
        try {
            NurseVerificationStatusDTO status = nurseService.getLicenseVerificationStatus(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Verification status retrieved", status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PUT /api/nurse/license
     */
    @PutMapping(value = "/license", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Resubmit License for Verification",
            description = "Use this when your license was REJECTED or EXPIRED. " +
                    "Upload new certificate and resubmit. Status changes to PENDING_VERIFICATION."
    )
    public ResponseEntity<ApiResponse<NurseVerificationStatusDTO>> resubmitLicense(
            Authentication authentication,
            @Valid @ModelAttribute NurseLicenseUpdateRequest request) {
        try {
            NurseVerificationStatusDTO status = nurseService.resubmitLicenseForVerification(
                    authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true,
                    "License resubmitted successfully. Awaiting admin verification.", status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 4. AVAILABILITY SCHEDULE
    // ===========================================================================

    /**
     * POST /api/nurse/availability/schedule
     */
    @PostMapping("/availability/schedule")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Create Availability Schedule", description = "Add availability for a specific day of week with start/end time")
    public ResponseEntity<ApiResponse<AvailabilityScheduleDTO>> createSchedule(
            Authentication authentication,
            @Valid @RequestBody CreateScheduleRequest request) {
        try {
            AvailabilityScheduleDTO schedule = nurseService.createSchedule(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Schedule created for " + request.getDayOfWeek(), schedule));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/availability/schedule
     */
    @GetMapping("/availability/schedule")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get All Availability Schedules")
    public ResponseEntity<ApiResponse<List<AvailabilityScheduleDTO>>> getSchedules(
            Authentication authentication) {
        try {
            List<AvailabilityScheduleDTO> schedules = nurseService.getSchedules(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Schedules retrieved successfully", schedules));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PUT /api/nurse/availability/schedule/{id}
     */
    @PutMapping("/availability/schedule/{id}")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Update Availability Schedule")
    public ResponseEntity<ApiResponse<AvailabilityScheduleDTO>> updateSchedule(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody CreateScheduleRequest request) {
        try {
            AvailabilityScheduleDTO schedule = nurseService.updateSchedule(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Schedule updated successfully", schedule));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * DELETE /api/nurse/availability/schedule/{id}
     */
    @DeleteMapping("/availability/schedule/{id}")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Delete Availability Schedule")
    public ResponseEntity<ApiResponse<Void>> deleteSchedule(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            nurseService.deleteSchedule(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Schedule deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    // ===========================================================================
    // 5. BOOKING MANAGEMENT
    // ===========================================================================

    /**
     * GET /api/nurse/bookings
     */
    @GetMapping("/bookings")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get All Bookings (Paginated)", description = "Returns all bookings assigned to this nurse")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getAllBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getAllBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Bookings retrieved successfully", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/{id}
     */
    @GetMapping("/bookings/{id}")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Single Booking Details")
    public ResponseEntity<ApiResponse<BookingDTO>> getBookingById(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            BookingDTO booking = nurseService.getBookingById(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking retrieved successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/pending
     */
    @GetMapping("/bookings/pending")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Pending Bookings", description = "Bookings waiting for nurse action (accept/reject)")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getPendingBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getPendingBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Pending bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/accepted
     */
    @GetMapping("/bookings/accepted")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Accepted Bookings", description = "Bookings accepted but not yet started")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getAcceptedBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getAcceptedBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Accepted bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/active
     */
    @GetMapping("/bookings/active")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Active / In-Progress Bookings", description = "Bookings currently in progress")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getActiveBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getActiveBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Active bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/history
     */
    @GetMapping("/bookings/history")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Completed Booking History")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getBookingHistory(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getBookingHistory(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking history retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/bookings/rejected
     */
    @GetMapping("/bookings/rejected")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Rejected Bookings")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getRejectedBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = nurseService.getRejectedBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Rejected bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PATCH /api/nurse/bookings/{id}/accept
     */
    @PatchMapping("/bookings/{id}/accept")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Accept Booking",
            description = "Accept a PENDING booking. Only VERIFIED nurses can accept. " +
                    "Nurse status changes to ON_DUTY. Patient gets notified."
    )
    public ResponseEntity<ApiResponse<BookingDTO>> acceptBooking(
            Authentication authentication,
            @PathVariable Long id,
            @RequestBody(required = false) BookingActionRequest request) {
        try {
            BookingActionRequest req = request != null ? request : new BookingActionRequest();
            BookingDTO booking = nurseService.acceptBooking(authentication.getName(), id, req);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking accepted successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PATCH /api/nurse/bookings/{id}/reject
     */
    @PatchMapping("/bookings/{id}/reject")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Reject Booking", description = "Reject a PENDING booking with a mandatory reason. Patient gets notified.")
    public ResponseEntity<ApiResponse<BookingDTO>> rejectBooking(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody BookingActionRequest request) {
        try {
            BookingDTO booking = nurseService.rejectBooking(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking rejected", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PATCH /api/nurse/bookings/{id}/start
     */
    @PatchMapping("/bookings/{id}/start")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Start Care Session", description = "Move booking from ACCEPTED to IN_PROGRESS when care begins")
    public ResponseEntity<ApiResponse<BookingDTO>> startBooking(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            BookingDTO booking = nurseService.startBooking(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Care session started", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PATCH /api/nurse/bookings/{id}/complete
     */
    @PatchMapping("/bookings/{id}/complete")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(
            summary = "Complete Booking",
            description = "Mark booking as COMPLETED. Nurse status returns to AVAILABLE. Patient gets notified to rate."
    )
    public ResponseEntity<ApiResponse<BookingDTO>> completeBooking(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            BookingDTO booking = nurseService.completeBooking(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking completed successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * POST /api/nurse/bookings/{id}/report
     */
    @PostMapping("/bookings/{id}/report")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Submit Care Report", description = "Submit a care report for any booking. Can be submitted at any stage.")
    public ResponseEntity<ApiResponse<BookingDTO>> submitCareReport(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody CareReportRequest request) {
        try {
            BookingDTO booking = nurseService.submitCareReport(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Care report submitted successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 6. REVIEWS & RATINGS
    // ===========================================================================

    /**
     * GET /api/nurse/reviews
     */
    @GetMapping("/reviews")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get All Reviews Received")
    public ResponseEntity<ApiResponse<PageResponse<ReviewDTO>>> getReviews(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<ReviewDTO> reviews = nurseService.getReviews(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Reviews retrieved successfully", reviews));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/reviews/stats
     */
    @GetMapping("/reviews/stats")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Rating Statistics", description = "Average rating + star distribution (1-5 star counts)")
    public ResponseEntity<ApiResponse<ReviewStatsDTO>> getReviewStats(Authentication authentication) {
        try {
            ReviewStatsDTO stats = nurseService.getReviewStats(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Review statistics retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * POST /api/nurse/reviews/{id}/reply
     */
    @PostMapping("/reviews/{id}/reply")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Reply to a Patient Review", description = "One-time reply to a patient's review")
    public ResponseEntity<ApiResponse<ReviewDTO>> replyToReview(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody ReviewReplyRequest request) {
        try {
            ReviewDTO review = nurseService.replyToReview(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Reply submitted successfully", review));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 7. DASHBOARD & ANALYTICS
    // ===========================================================================

    /**
     * GET /api/nurse/dashboard
     */
    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Dashboard Summary", description = "Total bookings, earnings, ratings, pending counts, unread notifications")
    public ResponseEntity<ApiResponse<NurseDashboardDTO>> getDashboard(Authentication authentication) {
        try {
            NurseDashboardDTO dashboard = nurseService.getDashboard(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard data retrieved", dashboard));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/stats/bookings
     */
    @GetMapping("/stats/bookings")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Booking Statistics", description = "Counts by status + acceptance rate + completion rate")
    public ResponseEntity<ApiResponse<BookingStatsDTO>> getBookingStats(Authentication authentication) {
        try {
            BookingStatsDTO stats = nurseService.getBookingStats(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking statistics retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 8. EARNINGS
    // ===========================================================================

    /**
     * GET /api/nurse/earnings
     */
    @GetMapping("/earnings")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Earnings Summary", description = "Total, monthly, weekly, daily earnings + completed booking counts")
    public ResponseEntity<ApiResponse<EarningsDTO>> getTotalEarnings(Authentication authentication) {
        try {
            EarningsDTO earnings = nurseService.getTotalEarnings(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Earnings retrieved successfully", earnings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/earnings/monthly
     */
    @GetMapping("/earnings/monthly")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Monthly Earnings", description = "Last 12 months earnings breakdown")
    public ResponseEntity<ApiResponse<List<MonthlyEarningsDTO>>> getMonthlyEarnings(
            Authentication authentication) {
        try {
            List<MonthlyEarningsDTO> earnings = nurseService.getMonthlyEarnings(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Monthly earnings retrieved", earnings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/earnings/breakdown
     */
    @GetMapping("/earnings/breakdown")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Earnings Breakdown", description = "Total earnings + monthly breakdown + highest earning month")
    public ResponseEntity<ApiResponse<EarningsBreakdownDTO>> getEarningsBreakdown(
            Authentication authentication) {
        try {
            EarningsBreakdownDTO breakdown = nurseService.getEarningsBreakdown(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Earnings breakdown retrieved", breakdown));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 9. NOTIFICATIONS
    // ===========================================================================

    /**
     * GET /api/nurse/notifications
     */
    @GetMapping("/notifications")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Get Notifications (Paginated)", description = "Ordered by latest first")
    public ResponseEntity<ApiResponse<PageResponse<NotificationDTO>>> getNotifications(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NotificationDTO> notifications = nurseService.getNotifications(
                    authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Notifications retrieved", notifications));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * PATCH /api/nurse/notifications/{id}/read
     */
    @PatchMapping("/notifications/{id}/read")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Mark Single Notification as Read")
    public ResponseEntity<ApiResponse<Void>> markNotificationAsRead(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            nurseService.markNotificationAsRead(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Notification marked as read"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    /**
     * PATCH /api/nurse/notifications/read-all
     */
    @PatchMapping("/notifications/read-all")
    @PreAuthorize("hasRole('NURSE')")
    @Operation(summary = "Mark All Notifications as Read")
    public ResponseEntity<ApiResponse<Void>> markAllNotificationsAsRead(Authentication authentication) {
        try {
            nurseService.markAllNotificationsAsRead(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "All notifications marked as read"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    // ===========================================================================
    // 10. PUBLIC SEARCH (accessible by authenticated patients via nurse endpoints)
    // ===========================================================================

    /**
     * GET /api/nurse/search
     */
    @GetMapping("/search")
    @Operation(
            summary = "Search Available Verified Nurses",
            description = "Public search for nurses. Filter by serviceCategory, patientCategory, nurseType, gender, " +
                    "bookingDuration, minExperience, minRating. Only VERIFIED + AVAILABLE nurses returned."
    )
    public ResponseEntity<ApiResponse<PageResponse<NursePublicProfileDTO>>> searchNurses(
            @ModelAttribute NurseSearchRequest searchRequest,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NursePublicProfileDTO> nurses = nurseService.searchAvailableNurses(
                    searchRequest, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurses retrieved successfully", nurses));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    /**
     * GET /api/nurse/{id}/profile
     */
    @GetMapping("/{id}/profile")
    @Operation(summary = "Get Public Nurse Profile by ID", description = "Returns public-safe nurse info without contact details")
    public ResponseEntity<ApiResponse<NursePublicProfileDTO>> getNursePublicProfile(@PathVariable Long id) {
        try {
            NursePublicProfileDTO nurse = nurseService.getNursePublicProfile(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse profile retrieved", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
}