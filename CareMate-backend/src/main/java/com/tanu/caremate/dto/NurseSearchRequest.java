package com.tanu.caremate.dto;

import com.tanu.caremate.enums.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseSearchRequest {
    private ServiceCategory serviceCategory;
    private PatientCategory patientCategory;
    private NurseType nurseType;
    private NurseGender gender;
    private BookingDuration bookingDuration;
    private Integer minExperience;
    private Double minRating;
    private NurseStatus status; // Defaults to AVAILABLE if null
}