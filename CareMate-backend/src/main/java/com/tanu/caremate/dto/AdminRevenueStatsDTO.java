package com.tanu.caremate.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class AdminRevenueStatsDTO {
    private BigDecimal totalRevenue;
    private BigDecimal revenueThisMonth;
    private BigDecimal revenueLastMonth;
    private BigDecimal revenueThisYear;
    private Long totalCompletedBookings;
    private BigDecimal averageBookingValue;
    private Long totalActiveSubscriptions;
    private BigDecimal subscriptionRevenueThisMonth;
}