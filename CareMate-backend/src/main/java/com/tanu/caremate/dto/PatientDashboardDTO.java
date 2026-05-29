package com.tanu.caremate.dto;

import com.tanu.caremate.enums.SubscriptionPlan;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientDashboardDTO {
    private Long totalBookings;
    private Long activeBookings;
    private Long completedBookings;
    private Long pendingBookings;
    private Long cancelledBookings;
    private BigDecimal totalAmountSpent;
    private SubscriptionPlan currentSubscriptionPlan;
    private LocalDate subscriptionExpiryDate;
    private Boolean isSubscriptionActive;
    private Long unreadNotifications;
    private Long favouriteNursesCount;
}