package com.tanu.caremate.dto;

import lombok.*;
import java.math.BigDecimal;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientBookingStatsDTO {
    private Long totalBookings;
    private Long pendingBookings;
    private Long acceptedBookings;
    private Long activeBookings;
    private Long completedBookings;
    private Long cancelledBookings;
    private Long rejectedBookings;
    private BigDecimal totalAmountSpent;
    private BigDecimal averageBookingCost;
    private Integer totalNursesHired;
}