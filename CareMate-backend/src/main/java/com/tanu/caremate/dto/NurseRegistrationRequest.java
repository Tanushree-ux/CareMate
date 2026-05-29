package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseRegistrationRequest {

    // ==================== BASIC INFO ====================
    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters")
    private String fullName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[6-9][0-9]{9}$", message = "Enter a valid 10-digit Indian mobile number")
    private String mobileNo;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).*$",
            message = "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    )
    private String password;

    @NotNull(message = "Age is required")
    @Min(value = 18, message = "Age must be at least 18")
    @Max(value = 65, message = "Age must not exceed 65")
    private Integer age;

    @NotNull(message = "Gender is required")
    private NurseGender gender;

    // ==================== PROFILE IMAGES ====================
    @NotNull(message = "Profile image is required")
    private MultipartFile profileImage1;

    private MultipartFile profileImage2; // Optional

    // ==================== PROFESSIONAL INFO ====================
    @NotNull(message = "Nurse type / qualification is required")
    private NurseType nurseType;

    @NotBlank(message = "Educational qualification details are required")
    @Size(max = 500, message = "Educational qualification cannot exceed 500 characters")
    private String educationalQualification;

    @NotNull(message = "Years of experience is required")
    @Min(value = 0, message = "Years of experience cannot be negative")
    @Max(value = 50, message = "Years of experience seems too high")
    private Integer yearsOfExperience;

    // ==================== NURSING LICENSE VERIFICATION ====================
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

    private MultipartFile selfieWithCertificateImage; // Recommended but optional

    // ==================== SPECIALIZATIONS ====================
    @NotEmpty(message = "At least one patient category specialization is required")
    private Set<PatientCategory> specializations;

    @NotEmpty(message = "At least one service category is required")
    private Set<ServiceCategory> serviceCategories;

    @NotEmpty(message = "At least one booking duration must be selected")
    private Set<BookingDuration> availableBookingDurations;

    @Size(max = 2000, message = "About me cannot exceed 2000 characters")
    private String aboutMe;
}