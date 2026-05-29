package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseUpdateRequest {

    @Size(max = 500, message = "Educational qualification cannot exceed 500 characters")
    private String educationalQualification;

    @Size(max = 2000, message = "About me cannot exceed 2000 characters")
    private String aboutMe;

    @Min(value = 0, message = "Years of experience cannot be negative")
    @Max(value = 50, message = "Years of experience seems too high")
    private Integer yearsOfExperience;

    @Min(value = 18, message = "Age must be at least 18")
    @Max(value = 65, message = "Age must not exceed 65")
    private Integer age;

    private NurseType nurseType;

    private Set<PatientCategory> specializations;

    private Set<ServiceCategory> serviceCategories;

    private Set<BookingDuration> availableBookingDurations;
}