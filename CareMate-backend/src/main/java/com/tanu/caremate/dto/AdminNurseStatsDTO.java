package com.tanu.caremate.dto;

import lombok.Data;

@Data
public class AdminNurseStatsDTO {
    private Long totalNurses;
    private Long verifiedNurses;
    private Long pendingVerificationNurses;
    private Long underReviewNurses;
    private Long rejectedNurses;
    private Long activeNurses;
    private Long deactivatedNurses;
    private Long availableNurses;
    private Long onDutyNurses;
    private Long bscNurses;
    private Long gnmNurses;
    private Long anmNurses;
    private Long caregiverNurses;
}