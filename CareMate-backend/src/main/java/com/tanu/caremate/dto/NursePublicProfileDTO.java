package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NursePublicProfileDTO {
    private Long id;
    private String fullName;
    private Integer age;
    private NurseGender gender;
    private String profileImage1;
    private NurseType nurseType;
    private String educationalQualification;
    private Integer yearsOfExperience;
    private Set<PatientCategory> specializations;
    private Set<ServiceCategory> serviceCategories;
    private Set<BookingDuration> availableBookingDurations;
    private NurseStatus status;
    private Double rating;
    private Integer totalReviews;
    private String aboutMe;
    // Note: contact info (email, mobile) NOT exposed in public profile
}