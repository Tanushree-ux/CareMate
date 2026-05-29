package com.tanu.caremate.dto;

import com.tanu.caremate.enums.NurseType;
import com.tanu.caremate.enums.NurseVerificationStatus;
import com.tanu.caremate.enums.StateNursingCouncil;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseVerificationStatusDTO {
    private Long nurseId;
    private String fullName;
    private String email;
    private String mobileNo;
    private NurseType nurseType;
    private String educationalQualification;
    private String nursingRegistrationNumber;
    private StateNursingCouncil stateNursingCouncil;
    private Integer registrationYear;
    private String nameAsPerCertificate;
    private String nursingCertificateImageUrl;
    private String selfieWithCertificateImageUrl;
    private NurseVerificationStatus verificationStatus;
    private String verificationRejectionReason;
    private LocalDateTime verifiedAt;
    private Long verifiedByAdminId;
    private LocalDateTime submittedAt;
}