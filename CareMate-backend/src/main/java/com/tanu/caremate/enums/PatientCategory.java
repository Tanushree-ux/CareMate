package com.tanu.caremate.enums;

public enum PatientCategory {
    // Post-Hospital Care
    POST_HOSPITAL("Post-Hospital Care Patient", 3200),

    // Elderly Care
    ELDERLY("Elderly Care Patient", 3000),

    // Chronic Illness
    CHRONIC_ILLNESS("Chronic Illness Patient", 2800),

    // Mother & Baby
    MOTHER_BABY("Mother & Baby Care Patient", 2500),

    // Bedridden
    FULL_BED_REST("Full Bed Rest / Bedridden Patient", 3500),
    PARTIAL_BED_REST("Partial Bed Rest Patient", 2600),

    // ICU / Critical
    CRITICAL_PATIENT("Critical / ICU Care Patient", 5000),

    // Special Needs
    WHEELCHAIR_DEPENDENT("Wheelchair Dependent Patient", 2800),
    MENTALLY_CHALLENGED("Mentally Challenged / Psychiatric Patient", 3800),
    SPECIAL_NEEDS("Special Needs / Disability Care Patient", 3200),

    // Short-term
    SHORT_TERM_CARE("Short-Term / Temporary Care Patient", 1500);

    private final String displayName;
    private final double baseCharge; // Base daily charge in INR

    PatientCategory(String displayName, double baseCharge) {
        this.displayName = displayName;
        this.baseCharge = baseCharge;
    }

    public String getDisplayName() {
        return displayName;
    }

    public double getBaseCharge() {
        return baseCharge;
    }
}