package com.tanu.caremate.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AdminRejectNurseRequest {

    @NotBlank(message = "Rejection reason is required")
    private String reason;

    private String remarks;
}