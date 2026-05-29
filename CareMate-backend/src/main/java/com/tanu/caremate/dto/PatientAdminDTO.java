package com.tanu.caremate.dto;

import com.tanu.caremate.enums.PatientCategory;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class PatientAdminDTO {
    private Long id;
    private String fullName;
    private String mobileNo;
    private String email;
    private Integer age;
    private PatientCategory category;
    private String medicalNotes;
    private String hospitalReportImage;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String familyMobileNo;
    private String familyEmail;
    private String familyContactName;
    private Long activeSubscriptionId;
    private Boolean isActive;
    private Long totalBookings;
    private Long completedBookings;
    private LocalDateTime createdAt;
}