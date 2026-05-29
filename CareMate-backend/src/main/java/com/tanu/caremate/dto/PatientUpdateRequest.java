package com.tanu.caremate.dto;

import com.tanu.caremate.enums.PatientCategory;
import jakarta.validation.constraints.*;
import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientUpdateRequest {
    @Size(max = 1000) private String medicalNotes;
    @Size(max = 500) private String address;
    private String city;
    private String state;
    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Enter valid 6-digit PIN code") private String pincode;
    @Pattern(regexp = "^[6-9][0-9]{9}$") private String familyMobileNo;
    @Email private String familyEmail;
    @Size(max = 100) private String familyContactName;
    private PatientCategory category;
    @Min(1) @Max(120) private Integer age;
}