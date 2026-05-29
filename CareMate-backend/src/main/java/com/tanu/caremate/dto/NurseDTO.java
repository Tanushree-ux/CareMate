package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseDTO {
    private Long id;
    private String fullName;
    private String mobileNo;
    private String email;
    private Integer age;
    private NurseGender gender;
    private String profileImage1;
    private String profileImage2;
    private String aboutMe;

    // Professional info
    private NurseType nurseType;
    private String educationalQualification;
    private Integer yearsOfExperience;

    // License verification
    private String nursingRegistrationNumber;
    private StateNursingCouncil stateNursingCouncil;
    private Integer registrationYear;
    private String nameAsPerCertificate;
    private NurseVerificationStatus verificationStatus;
    private String verificationRejectionReason;
    private LocalDateTime verifiedAt;

    // Specializations
    private Set<PatientCategory> specializations;
    private Set<ServiceCategory> serviceCategories;
    private Set<BookingDuration> availableBookingDurations;

    // Status
    private NurseStatus status;
    private Boolean isActive;

    // Ratings (computed)
    private Double rating;
    private Integer totalReviews;

    private LocalDateTime createdAt;
}