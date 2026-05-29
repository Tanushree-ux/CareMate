package com.tanu.caremate.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class AdminDashboardDTO {

    // Nurse stats
    private Long totalNurses;
    private Long verifiedNurses;
    private Long pendingVerificationNurses;
    private Long rejectedNurses;
    private Long activeNurses;
    private Long inactiveNurses;

    // Patient stats
    private Long totalPatients;
    private Long activePatients;
    private Long inactivePatients;

    // Booking stats
    private Long totalBookings;
    private Long pendingBookings;
    private Long activeBookings;
    private Long completedBookings;
    private Long cancelledBookings;
    private Long rejectedBookings;

    // Revenue
    private BigDecimal totalRevenue;
    private BigDecimal revenueThisMonth;

    // Subscription stats
    private Long totalActiveSubscriptions;
    private Long standardSubscriptions;
    private Long plusSubscriptions;
    private Long premiumSubscriptions;

    // Review stats
    private Long totalReviews;
    private Double platformAverageRating;
}