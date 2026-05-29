package com.tanu.caremate.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AdminDeactivateRequest {

    @NotBlank(message = "Reason is required")
    private String reason;
}