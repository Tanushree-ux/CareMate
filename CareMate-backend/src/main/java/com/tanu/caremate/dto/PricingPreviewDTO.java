package com.tanu.caremate.dto;

import com.tanu.caremate.enums.BookingDuration;
import com.tanu.caremate.enums.PatientCategory;
import com.tanu.caremate.enums.ServiceCategory;
import com.tanu.caremate.enums.SubscriptionPlan;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data @NoArgsConstructor @AllArgsConstructor
public class PricingPreviewDTO {
    private PatientCategory patientCategory;
    private ServiceCategory serviceCategory;
    private BookingDuration bookingDuration;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer totalDays;
    private BigDecimal baseDailyCharge;
    private BigDecimal durationMultiplier;
    private BigDecimal grossAmount;
    private SubscriptionPlan subscriptionPlan;
    private BigDecimal subscriptionDiscount;
    private BigDecimal finalAmount;
    private String pricingBreakdown;
}