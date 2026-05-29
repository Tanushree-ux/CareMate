package com.tanu.caremate.dto;

import com.tanu.caremate.enums.SubscriptionPlan;
import jakarta.validation.constraints.*;
import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor
public class SubscriptionPurchaseRequest {
    @NotNull(message = "Subscription plan is required") private SubscriptionPlan plan;
    @NotBlank(message = "Payment method is required") private String paymentMethod;
    @NotBlank(message = "Transaction ID is required") private String transactionId;
    private Boolean autoRenew = false;
}