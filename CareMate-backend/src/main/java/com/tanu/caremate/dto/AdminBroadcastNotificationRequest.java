package com.tanu.caremate.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AdminBroadcastNotificationRequest {

    // Target: "ALL", "NURSES", "PATIENTS"
    @NotBlank(message = "Target audience is required")
    private String targetAudience;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Message is required")
    private String message;
}