package com.tanu.caremate.dto;

import com.tanu.caremate.enums.StateNursingCouncil;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseLicenseUpdateRequest {

    @NotBlank(message = "Nursing Registration Number is required")
    @Size(max = 50, message = "Registration number cannot exceed 50 characters")
    private String nursingRegistrationNumber;

    @NotNull(message = "State Nursing Council is required")
    private StateNursingCouncil stateNursingCouncil;

    @NotNull(message = "Registration year is required")
    @Min(value = 1990, message = "Registration year seems too old")
    @Max(value = 2025, message = "Registration year cannot be in the future")
    private Integer registrationYear;

    @NotBlank(message = "Name as per certificate is required")
    @Size(max = 100, message = "Name as per certificate cannot exceed 100 characters")
    private String nameAsPerCertificate;

    @NotNull(message = "Nursing certificate image is required")
    private MultipartFile nursingCertificateImage;

    private MultipartFile selfieWithCertificateImage;
}