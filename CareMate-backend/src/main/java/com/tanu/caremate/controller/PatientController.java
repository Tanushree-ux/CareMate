package com.tanu.caremate.controller;

import com.tanu.caremate.dto.*;
import com.tanu.caremate.enums.BookingDuration;
import com.tanu.caremate.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/patient")
@RequiredArgsConstructor
@Tag(name = "Patient", description = "Patient registration, profile, bookings, subscriptions and favourites")
@SecurityRequirement(name = "Bearer Authentication")
public class PatientController {

    private final PatientService patientService;

    // ===========================================================================
    // 1. AUTHENTICATION
    // ===========================================================================

    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Register as Patient",
            description = "Register with medical document upload. " +
                    "Required fields: fullName, mobileNo, email, password, age, hospitalReportImage, " +
                    "category, familyMobileNo, familyEmail")
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @ModelAttribute PatientRegistrationRequest request) {
        try {
            AuthResponse response = patientService.register(request);
            return ResponseEntity.ok(new ApiResponse<>(true, response.getMessage(), response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PostMapping("/login")
    @Operation(summary = "Patient Login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody PatientLoginRequest request) {
        try {
            AuthResponse response = patientService.login(request);
            return ResponseEntity.ok(new ApiResponse<>(true, response.getMessage(), response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 2. PROFILE MANAGEMENT
    // ===========================================================================

    @GetMapping("/profile")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get My Profile")
    public ResponseEntity<ApiResponse<PatientDTO>> getProfile(Authentication authentication) {
        try {
            PatientDTO patient = patientService.getProfile(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Profile retrieved successfully", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Update Profile",
            description = "Update medicalNotes, address, city, state, pincode, " +
                    "familyMobileNo, familyEmail, familyContactName, category, age")
    public ResponseEntity<ApiResponse<PatientDTO>> updateProfile(
            Authentication authentication,
            @Valid @RequestBody PatientUpdateRequest request) {
        try {
            PatientDTO patient = patientService.updateProfile(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Profile updated successfully", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PostMapping(value = "/profile/document", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Update Medical Document", description = "Upload a new hospital report / medical document")
    public ResponseEntity<ApiResponse<PatientDTO>> updateMedicalDocument(
            Authentication authentication,
            @RequestParam("file") MultipartFile file) {
        try {
            PatientDTO patient = patientService.updateMedicalDocument(authentication.getName(), file);
            return ResponseEntity.ok(new ApiResponse<>(true, "Medical document updated successfully", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PutMapping("/profile/password")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Change Password")
    public ResponseEntity<ApiResponse<Void>> changePassword(
            Authentication authentication,
            @Valid @RequestBody ChangePasswordRequest request) {
        try {
            patientService.changePassword(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Password changed successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    // ===========================================================================
    // 3. NURSE SEARCH & BROWSE
    // ===========================================================================

    @GetMapping("/nurses/search")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Search Available Nurses",
            description = "Filter by: serviceCategory, patientCategory, nurseType, gender, " +
                    "bookingDuration, minExperience, minRating. All optional - returns all VERIFIED AVAILABLE nurses if no filters.")
    public ResponseEntity<ApiResponse<PageResponse<NursePublicProfileDTO>>> searchNurses(
            @ModelAttribute NurseSearchRequest searchRequest,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NursePublicProfileDTO> nurses = patientService.searchNurses(searchRequest, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurses retrieved successfully", nurses));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/{nurseId}")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Nurse Public Profile by ID")
    public ResponseEntity<ApiResponse<NursePublicProfileDTO>> getNurseProfile(
            @PathVariable Long nurseId) {
        try {
            NursePublicProfileDTO nurse = patientService.getNurseProfile(nurseId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse profile retrieved", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/{nurseId}/reviews")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get a Nurse's Reviews")
    public ResponseEntity<ApiResponse<PageResponse<ReviewDTO>>> getNurseReviews(
            @PathVariable Long nurseId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<ReviewDTO> reviews = patientService.getNurseReviews(nurseId, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Reviews retrieved", reviews));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 4. BOOKING MANAGEMENT
    // ===========================================================================

    @PostMapping("/bookings")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Create New Booking",
            description = "Book a nurse. Required: nurseId, serviceCategory, bookingDuration, " +
                    "serviceDescription, startDate, endDate. Pricing is auto-calculated.")
    public ResponseEntity<ApiResponse<BookingDTO>> createBooking(
            Authentication authentication,
            @Valid @RequestBody PatientBookingRequest request) {
        try {
            BookingDTO booking = patientService.createBooking(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking created successfully. Waiting for nurse confirmation.", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get All My Bookings (Paginated)")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getMyBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getMyBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Bookings retrieved successfully", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/{id}")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Single Booking Details")
    public ResponseEntity<ApiResponse<BookingDTO>> getBookingById(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            BookingDTO booking = patientService.getBookingById(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking retrieved successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/pending")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Pending Bookings", description = "Bookings waiting for nurse to accept/reject")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getPendingBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getPendingBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Pending bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/active")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Active / In-Progress Bookings")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getActiveBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getActiveBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Active bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/history")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Completed Booking History")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getBookingHistory(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getBookingHistory(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking history retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/rejected")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Rejected Bookings", description = "Bookings that were rejected by the nurse")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getRejectedBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getRejectedBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Rejected bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/cancelled")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Cancelled Bookings", description = "Bookings cancelled by the patient")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getCancelledBookings(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> bookings = patientService.getCancelledBookings(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Cancelled bookings retrieved", bookings));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @DeleteMapping("/bookings/{id}/cancel")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Cancel a Booking", description = "Provide a cancellation reason. Cannot cancel COMPLETED bookings.")
    public ResponseEntity<ApiResponse<BookingDTO>> cancelBooking(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody PatientBookingCancelRequest request) {
        try {
            BookingDTO booking = patientService.cancelBooking(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking cancelled successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 5. PRICING PREVIEW
    // ===========================================================================

    @PostMapping("/bookings/pricing-preview")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Pricing Preview",
            description = "Preview the cost before booking. Pass nurseId, bookingDuration, startDate, endDate as query params.")
    public ResponseEntity<ApiResponse<PricingPreviewDTO>> getPricingPreview(
            Authentication authentication,
            @RequestParam Long nurseId,
            @RequestParam BookingDuration bookingDuration,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            PricingPreviewDTO pricing = patientService.getPricingPreview(
                    authentication.getName(), nurseId, bookingDuration, startDate, endDate);
            return ResponseEntity.ok(new ApiResponse<>(true, "Pricing calculated successfully", pricing));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 6. REVIEWS
    // ===========================================================================

    @PostMapping("/bookings/{bookingId}/review")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Submit Review for Completed Booking",
            description = "Rating (1-5) is required. Comment is optional. Only COMPLETED bookings can be reviewed.")
    public ResponseEntity<ApiResponse<ReviewDTO>> submitReview(
            Authentication authentication,
            @PathVariable Long bookingId,
            @Valid @RequestBody PatientReviewRequest request) {
        try {
            ReviewDTO review = patientService.submitReview(authentication.getName(), bookingId, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Review submitted successfully", review));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/reviews")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get All My Reviews")
    public ResponseEntity<ApiResponse<PageResponse<ReviewDTO>>> getMyReviews(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<ReviewDTO> reviews = patientService.getMyReviews(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Reviews retrieved successfully", reviews));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 7. FAVOURITE NURSES
    // ===========================================================================

    @GetMapping("/favourites")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get All Favourite Nurses")
    public ResponseEntity<ApiResponse<List<FavouriteNurseDTO>>> getFavouriteNurses(
            Authentication authentication) {
        try {
            List<FavouriteNurseDTO> favourites = patientService.getFavouriteNurses(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Favourite nurses retrieved", favourites));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PostMapping("/favourites/{nurseId}")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Add Nurse to Favourites")
    public ResponseEntity<ApiResponse<FavouriteNurseDTO>> addFavouriteNurse(
            Authentication authentication,
            @PathVariable Long nurseId) {
        try {
            FavouriteNurseDTO fav = patientService.addFavouriteNurse(authentication.getName(), nurseId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse added to favourites", fav));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @DeleteMapping("/favourites/{nurseId}")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Remove Nurse from Favourites")
    public ResponseEntity<ApiResponse<Void>> removeFavouriteNurse(
            Authentication authentication,
            @PathVariable Long nurseId) {
        try {
            patientService.removeFavouriteNurse(authentication.getName(), nurseId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse removed from favourites"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/favourites/{nurseId}/check")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Check if Nurse is in Favourites")
    public ResponseEntity<ApiResponse<Boolean>> isFavouriteNurse(
            Authentication authentication,
            @PathVariable Long nurseId) {
        try {
            boolean result = patientService.isFavouriteNurse(authentication.getName(), nurseId);
            return ResponseEntity.ok(new ApiResponse<>(true, result ? "Nurse is in favourites" : "Nurse is not in favourites", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 8. SUBSCRIPTIONS
    // ===========================================================================

    @GetMapping("/subscription/plans")
    @Operation(summary = "Get All Subscription Plans", description = "Lists all plans with pricing and discount info. No auth required.")
    public ResponseEntity<ApiResponse<Object>> getSubscriptionPlans() {
        try {
            var plans = patientService.getSubscriptionPlans();
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscription plans retrieved", plans));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PostMapping("/subscription")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Purchase Subscription Plan",
            description = "Plans: STANDARD (₹499/mo, 5% off), PLUS (₹799/mo, 10% off), PREMIUM (₹1499/mo, 15% off). " +
                    "Any existing subscription is cancelled and replaced.")
    public ResponseEntity<ApiResponse<SubscriptionDTO>> purchaseSubscription(
            Authentication authentication,
            @Valid @RequestBody SubscriptionPurchaseRequest request) {
        try {
            SubscriptionDTO sub = patientService.purchaseSubscription(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscription purchased successfully", sub));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/subscription")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Active Subscription", description = "Returns current plan. Returns BASIC if no paid plan active.")
    public ResponseEntity<ApiResponse<SubscriptionDTO>> getActiveSubscription(
            Authentication authentication) {
        try {
            SubscriptionDTO sub = patientService.getActiveSubscription(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscription retrieved successfully", sub));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/subscription/history")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Subscription History")
    public ResponseEntity<ApiResponse<PageResponse<SubscriptionDTO>>> getSubscriptionHistory(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<SubscriptionDTO> history = patientService.getSubscriptionHistory(authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscription history retrieved", history));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @DeleteMapping("/subscription/cancel")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Cancel Active Subscription")
    public ResponseEntity<ApiResponse<SubscriptionDTO>> cancelSubscription(
            Authentication authentication) {
        try {
            SubscriptionDTO sub = patientService.cancelSubscription(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscription cancelled successfully", sub));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 9. DASHBOARD & STATS
    // ===========================================================================

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Dashboard Summary",
            description = "Total bookings, active, completed, cancelled, amount spent, subscription info, " +
                    "favourite nurses count, unread notifications")
    public ResponseEntity<ApiResponse<PatientDashboardDTO>> getDashboard(Authentication authentication) {
        try {
            PatientDashboardDTO dashboard = patientService.getDashboard(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard data retrieved", dashboard));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/stats/bookings")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Booking Statistics",
            description = "Counts by status + total amount spent + average booking cost + total nurses hired")
    public ResponseEntity<ApiResponse<PatientBookingStatsDTO>> getBookingStats(Authentication authentication) {
        try {
            PatientBookingStatsDTO stats = patientService.getBookingStats(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking statistics retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 10. NOTIFICATIONS
    // ===========================================================================

    @GetMapping("/notifications")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Get Notifications (Paginated)", description = "Ordered by latest first")
    public ResponseEntity<ApiResponse<PageResponse<NotificationDTO>>> getNotifications(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NotificationDTO> notifications = patientService.getNotifications(
                    authentication.getName(), pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Notifications retrieved", notifications));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/notifications/{id}/read")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Mark Single Notification as Read")
    public ResponseEntity<ApiResponse<Void>> markNotificationAsRead(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            patientService.markNotificationAsRead(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Notification marked as read"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PatchMapping("/notifications/read-all")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Mark All Notifications as Read")
    public ResponseEntity<ApiResponse<Void>> markAllNotificationsAsRead(Authentication authentication) {
        try {
            patientService.markAllNotificationsAsRead(authentication.getName());
            return ResponseEntity.ok(new ApiResponse<>(true, "All notifications marked as read"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }
}