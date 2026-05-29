package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Set;

@Data
public class NurseAdminDTO {
    private Long id;
    private String fullName;
    private String mobileNo;
    private String email;
    private Integer age;
    private String gender;
    private String profileImage1;
    private String profileImage2;
    private NurseType nurseType;
    private String educationalQualification;
    private Integer yearsOfExperience;
    private String aboutMe;
    private Set<PatientCategory> specializations;
    private Set<ServiceCategory> serviceCategories;
    private Set<BookingDuration> availableBookingDurations;
    private NurseStatus status;
    private NurseVerificationStatus verificationStatus;
    private String verificationRejectionReason;
    private String nursingRegistrationNumber;
    private StateNursingCouncil stateNursingCouncil; // ✅ FIXED: was String, must be StateNursingCouncil enum
    private Integer registrationYear;
    private String nameAsPerCertificate;
    private String nursingCertificateImage;
    private String selfieWithCertificateImage;
    private LocalDateTime verifiedAt;
    private Long verifiedByAdminId;
    private Boolean isActive;
    private Double rating;
    private Integer totalReviews;
    private Long totalBookings;
    private LocalDateTime createdAt;
}