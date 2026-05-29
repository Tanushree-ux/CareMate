package com.tanu.caremate.dto;

import com.tanu.caremate.enums.SubscriptionPlan;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data @NoArgsConstructor @AllArgsConstructor
public class SubscriptionDTO {
    private Long id;
    private Long patientId;
    private String patientName;
    private SubscriptionPlan plan;
    private String planDisplayName;
    private String planFeatures;
    private BigDecimal amount;
    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean isActive;
    private Boolean autoRenew;
    private Integer daysRemaining;
    private LocalDateTime cancelledAt;
    private LocalDateTime createdAt;
}