package com.tanu.caremate.controller;

import com.tanu.caremate.dto.*;
import com.tanu.caremate.enums.BookingStatus;
import com.tanu.caremate.enums.NurseVerificationStatus;
import com.tanu.caremate.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@Tag(name = "Admin", description = "Admin authentication and platform management")
public class AdminController {

    private final AdminService adminService;

    // ===========================================================================
    // 1. AUTH (2 endpoints)
    // ===========================================================================

    @PostMapping("/login")
    @Operation(summary = "Admin Login",
            description = "Login with predefined admin credentials. Returns JWT token.")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody AdminLoginRequest request) {
        try {
            AuthResponse response = adminService.login(request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/health")
    @Operation(summary = "Health Check", description = "Check if admin portal is accessible")
    public ResponseEntity<ApiResponse<String>> healthCheck() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Admin portal is running", "OK"));
    }

    // ===========================================================================
    // 2. NURSE MANAGEMENT (10 endpoints)
    // ===========================================================================

    @GetMapping("/nurses")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get All Nurses",
            description = "Paginated list of all nurses on the platform. Includes full details and verification status.")
    public ResponseEntity<ApiResponse<PageResponse<NurseAdminDTO>>> getAllNurses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NurseAdminDTO> response = adminService.getAllNurses(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurses retrieved successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Nurse by ID",
            description = "Full nurse detail including certificate images, verification status, booking count, rating.")
    public ResponseEntity<ApiResponse<NurseAdminDTO>> getNurseById(@PathVariable Long id) {
        try {
            NurseAdminDTO nurse = adminService.getNurseById(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse retrieved successfully", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/pending-verification")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Nurses Pending Verification",
            description = "Nurses who have registered and are waiting for license verification. This is the main verification queue.")
    public ResponseEntity<ApiResponse<PageResponse<NurseAdminDTO>>> getPendingVerificationNurses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NurseAdminDTO> response = adminService.getNursesByVerificationStatus(
                    NurseVerificationStatus.PENDING_VERIFICATION, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Pending verification nurses retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/verified")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Verified Nurses", description = "All nurses whose license has been verified and approved.")
    public ResponseEntity<ApiResponse<PageResponse<NurseAdminDTO>>> getVerifiedNurses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NurseAdminDTO> response = adminService.getNursesByVerificationStatus(
                    NurseVerificationStatus.VERIFIED, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Verified nurses retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/rejected")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Rejected Nurses", description = "Nurses whose license verification was rejected.")
    public ResponseEntity<ApiResponse<PageResponse<NurseAdminDTO>>> getRejectedNurses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<NurseAdminDTO> response = adminService.getNursesByVerificationStatus(
                    NurseVerificationStatus.REJECTED, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Rejected nurses retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/nurses/{id}/verify")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Verify Nurse License",
            description = "Approve a nurse's license. Sets status to VERIFIED, records verifiedAt timestamp, " +
                    "sends notification to nurse, and logs admin action.")
    public ResponseEntity<ApiResponse<NurseAdminDTO>> verifyNurse(
            Authentication authentication,
            @PathVariable Long id,
            @RequestBody(required = false) AdminVerifyNurseRequest request) {
        try {
            if (request == null) request = new AdminVerifyNurseRequest();
            NurseAdminDTO nurse = adminService.verifyNurse(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse license verified successfully", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/nurses/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Reject Nurse License",
            description = "Reject a nurse's license with a reason. Nurse will be notified to re-submit documents.")
    public ResponseEntity<ApiResponse<NurseAdminDTO>> rejectNurse(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody AdminRejectNurseRequest request) {
        try {
            NurseAdminDTO nurse = adminService.rejectNurse(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse license rejected", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/nurses/{id}/deactivate")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Deactivate Nurse Account",
            description = "Deactivate a nurse account. The nurse will not be able to login or receive bookings.")
    public ResponseEntity<ApiResponse<NurseAdminDTO>> deactivateNurse(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody AdminDeactivateRequest request) {
        try {
            NurseAdminDTO nurse = adminService.deactivateNurse(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse account deactivated", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/nurses/{id}/activate")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Activate Nurse Account", description = "Re-activate a previously deactivated nurse account.")
    public ResponseEntity<ApiResponse<NurseAdminDTO>> activateNurse(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            NurseAdminDTO nurse = adminService.activateNurse(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse account activated", nurse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/nurses/{id}/verification-logs")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Nurse Verification Audit Logs",
            description = "Full audit trail of every verification status change for a nurse. " +
                    "Shows who changed what and when.")
    public ResponseEntity<ApiResponse<List<NurseLicenseVerificationLogDTO>>> getNurseVerificationLogs(
            @PathVariable Long id) {
        try {
            List<NurseLicenseVerificationLogDTO> logs = adminService.getNurseVerificationLogs(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Verification logs retrieved", logs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 3. PATIENT MANAGEMENT (7 endpoints)
    // ===========================================================================

    @GetMapping("/patients")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get All Patients", description = "Paginated list of all registered patients.")
    public ResponseEntity<ApiResponse<PageResponse<PatientAdminDTO>>> getAllPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<PatientAdminDTO> response = adminService.getAllPatients(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patients retrieved successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/patients/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Patient by ID",
            description = "Full patient detail including medical info, family contact, and booking stats.")
    public ResponseEntity<ApiResponse<PatientAdminDTO>> getPatientById(@PathVariable Long id) {
        try {
            PatientAdminDTO patient = adminService.getPatientById(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient retrieved successfully", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/patients/active")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Active Patients", description = "All patients with active accounts.")
    public ResponseEntity<ApiResponse<PageResponse<PatientAdminDTO>>> getActivePatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return ResponseEntity.ok(new ApiResponse<>(true, "Active patients retrieved",
                    adminService.getPatientsByStatus(true, pageable)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/patients/inactive")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Inactive Patients", description = "All patients whose accounts are deactivated.")
    public ResponseEntity<ApiResponse<PageResponse<PatientAdminDTO>>> getInactivePatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return ResponseEntity.ok(new ApiResponse<>(true, "Inactive patients retrieved",
                    adminService.getPatientsByStatus(false, pageable)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/patients/{id}/deactivate")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Deactivate Patient Account",
            description = "Deactivate a patient account. The patient cannot login or make new bookings.")
    public ResponseEntity<ApiResponse<PatientAdminDTO>> deactivatePatient(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody AdminDeactivateRequest request) {
        try {
            PatientAdminDTO patient = adminService.deactivatePatient(authentication.getName(), id, request);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient account deactivated", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PatchMapping("/patients/{id}/activate")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Activate Patient Account", description = "Re-activate a deactivated patient account.")
    public ResponseEntity<ApiResponse<PatientAdminDTO>> activatePatient(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            PatientAdminDTO patient = adminService.activatePatient(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient account activated", patient));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/patients/{id}/bookings")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Patient's Booking History",
            description = "All bookings made by a specific patient, paginated.")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getPatientBookings(
            @PathVariable Long id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> response = adminService.getPatientBookings(id, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient bookings retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 4. BOOKING MANAGEMENT (5 endpoints)
    // ===========================================================================

    @GetMapping("/bookings")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get All Bookings", description = "All bookings across the platform, paginated.")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getAllBookings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> response = adminService.getAllBookings(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Bookings retrieved successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Booking by ID", description = "Full booking detail including patient, nurse, pricing, and timeline.")
    public ResponseEntity<ApiResponse<BookingDTO>> getBookingById(@PathVariable Long id) {
        try {
            BookingDTO booking = adminService.getBookingById(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking retrieved successfully", booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/by-status")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Bookings by Status",
            description = "Filter bookings by status. Valid values: PENDING, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED, REJECTED")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getBookingsByStatus(
            @RequestParam BookingStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> response = adminService.getBookingsByStatus(status, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Bookings retrieved by status: " + status, response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/nurse/{nurseId}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Bookings by Nurse", description = "All bookings assigned to a specific nurse.")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getBookingsByNurse(
            @PathVariable Long nurseId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> response = adminService.getBookingsByNurse(nurseId, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse bookings retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/bookings/patient/{patientId}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Bookings by Patient", description = "All bookings made by a specific patient.")
    public ResponseEntity<ApiResponse<PageResponse<BookingDTO>>> getBookingsByPatient(
            @PathVariable Long patientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<BookingDTO> response = adminService.getBookingsByPatient(patientId, pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient bookings retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 5. REVIEW MANAGEMENT (3 endpoints)
    // ===========================================================================

    @GetMapping("/reviews")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get All Reviews", description = "All patient reviews on the platform, paginated.")
    public ResponseEntity<ApiResponse<PageResponse<ReviewDTO>>> getAllReviews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<ReviewDTO> response = adminService.getAllReviews(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Reviews retrieved successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/reviews/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Review by ID", description = "Full review detail including patient, nurse, rating, and comment.")
    public ResponseEntity<ApiResponse<ReviewDTO>> getReviewById(@PathVariable Long id) {
        try {
            ReviewDTO review = adminService.getReviewById(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Review retrieved successfully", review));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @DeleteMapping("/reviews/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Delete Inappropriate Review",
            description = "Permanently delete a review that violates platform guidelines. This action cannot be undone.")
    public ResponseEntity<ApiResponse<Void>> deleteReview(
            Authentication authentication,
            @PathVariable Long id) {
        try {
            adminService.deleteReview(authentication.getName(), id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Review deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    // ===========================================================================
    // 6. SUBSCRIPTION MANAGEMENT (3 endpoints)
    // ===========================================================================

    @GetMapping("/subscriptions")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get All Subscriptions", description = "All subscription records across the platform.")
    public ResponseEntity<ApiResponse<PageResponse<SubscriptionDTO>>> getAllSubscriptions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<SubscriptionDTO> response = adminService.getAllSubscriptions(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Subscriptions retrieved successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/subscriptions/active")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Active Subscriptions", description = "All currently active paid subscriptions.")
    public ResponseEntity<ApiResponse<PageResponse<SubscriptionDTO>>> getActiveSubscriptions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            PageResponse<SubscriptionDTO> response = adminService.getActiveSubscriptions(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Active subscriptions retrieved", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/subscriptions/patient/{patientId}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get Patient Subscription History",
            description = "All subscription records for a specific patient including past and current plans.")
    public ResponseEntity<ApiResponse<List<SubscriptionDTO>>> getPatientSubscriptions(
            @PathVariable Long patientId) {
        try {
            List<SubscriptionDTO> subscriptions = adminService.getPatientSubscriptions(patientId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Patient subscriptions retrieved", subscriptions));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 7. DASHBOARD & ANALYTICS (5 endpoints)
    // ===========================================================================

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Admin Dashboard",
            description = "Complete platform overview: nurse stats, patient stats, booking stats, " +
                    "revenue, subscription counts, and review stats. The main admin home screen data.")
    public ResponseEntity<ApiResponse<AdminDashboardDTO>> getDashboard() {
        try {
            AdminDashboardDTO dashboard = adminService.getDashboard();
            return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard data retrieved", dashboard));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/stats/bookings")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Booking Statistics",
            description = "Booking counts by status, total revenue, average booking value, this month vs last month.")
    public ResponseEntity<ApiResponse<AdminBookingStatsDTO>> getBookingStats() {
        try {
            AdminBookingStatsDTO stats = adminService.getBookingStats();
            return ResponseEntity.ok(new ApiResponse<>(true, "Booking stats retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/stats/revenue")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Revenue Statistics",
            description = "Total revenue, this month, last month, this year, average booking value, subscription revenue.")
    public ResponseEntity<ApiResponse<AdminRevenueStatsDTO>> getRevenueStats() {
        try {
            AdminRevenueStatsDTO stats = adminService.getRevenueStats();
            return ResponseEntity.ok(new ApiResponse<>(true, "Revenue stats retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @GetMapping("/stats/nurses")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Nurse Statistics",
            description = "Nurse counts by verification status, active/inactive, available/on-duty, by type.")
    public ResponseEntity<ApiResponse<AdminNurseStatsDTO>> getNurseStats() {
        try {
            AdminNurseStatsDTO stats = adminService.getNurseStats();
            return ResponseEntity.ok(new ApiResponse<>(true, "Nurse stats retrieved", stats));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    // ===========================================================================
    // 8. BROADCAST NOTIFICATION (1 endpoint)
    // ===========================================================================

    @PostMapping("/notifications/broadcast")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Send Broadcast Notification",
            description = "Send a notification to all nurses, all patients, or everyone on the platform. " +
                    "targetAudience: 'NURSES', 'PATIENTS', or 'ALL'")
    public ResponseEntity<ApiResponse<Void>> broadcastNotification(
            Authentication authentication,
            @Valid @RequestBody AdminBroadcastNotificationRequest request) {
        try {
            adminService.broadcastNotification(authentication.getName(), request);
            return ResponseEntity.ok(new ApiResponse<>(true,
                    "Notification broadcast sent to: " + request.getTargetAudience()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse<>(false, e.getMessage()));
        }
    }
}