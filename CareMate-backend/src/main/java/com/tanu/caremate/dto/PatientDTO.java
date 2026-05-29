package com.tanu.caremate.dto;

import com.tanu.caremate.enums.PatientCategory;
import lombok.*;
import java.time.LocalDateTime;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientDTO {
    private Long id;
    private String fullName;
    private String mobileNo;
    private String email;
    private Integer age;
    private String hospitalReportImage;
    private PatientCategory category;
    private String medicalNotes;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String familyMobileNo;
    private String familyEmail;
    private String familyContactName;
    private Long activeSubscriptionId;
    private Boolean isActive;
    private LocalDateTime createdAt;
}