package com.tanu.caremate.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class AdminBookingStatsDTO {
    private Long totalBookings;
    private Long pendingBookings;
    private Long acceptedBookings;
    private Long activeBookings;
    private Long completedBookings;
    private Long cancelledBookings;
    private Long rejectedBookings;
    private BigDecimal totalRevenue;
    private BigDecimal averageBookingValue;
    private Long bookingsThisMonth;
    private Long bookingsLastMonth;
}