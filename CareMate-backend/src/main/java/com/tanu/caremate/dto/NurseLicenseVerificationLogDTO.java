package com.tanu.caremate.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseLicenseVerificationLogDTO {
    private Long id;
    private Long nurseId;
    private String nurseName;
    private Long adminId;
    private String previousStatus;
    private String newStatus;
    private String remarks;
    private LocalDateTime actionAt;
}