package com.tanu.caremate.dto;

import com.tanu.caremate.enums.PatientCategory;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.*;
import lombok.*;
import org.springframework.web.multipart.MultipartFile;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientRegistrationRequest {



    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100) private String fullName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[6-9][0-9]{9}$", message = "Enter a valid 10-digit Indian mobile number")
    private String mobileNo;

    @NotBlank @Email(message = "Invalid email format") private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).*$",
            message = "Password must have uppercase, lowercase and number")
    private String password;

    @NotNull(message = "Age is required")
    @Min(value = 1) @Max(value = 120) private Integer age;

    @NotNull(message = "Hospital report / medical document is required")
    private MultipartFile hospitalReportImage;

    @Enumerated(EnumType.STRING)
    @NotNull(message = "Patient category is required") private PatientCategory category;

    @Size(max = 1000) private String medicalNotes;
    @Size(max = 500) private String address;
    private String city;
    private String state;

    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Enter valid 6-digit PIN code")
    private String pincode;

    @NotBlank(message = "Family contact mobile is required")
    @Pattern(regexp = "^[6-9][0-9]{9}$") private String familyMobileNo;

    @NotBlank @Email(message = "Invalid family email") private String familyEmail;
    @Size(max = 100) private String familyContactName;
}