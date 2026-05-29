package com.tanu.caremate.enums;

public enum ServiceCategory {
    POST_HOSPITAL_CARE("Post-Hospital Care", "Patient just came home after surgery or hospital stay"),
    ELDERLY_CARE("Elderly Care", "Senior citizens needing daily or continuous support"),
    CHRONIC_ILLNESS_CARE("Chronic Illness Care", "Long-term medical conditions requiring regular nursing"),
    MOTHER_BABY_CARE("Mother & Baby Care", "Post-delivery and newborn care support"),
    BEDRIDDEN_PATIENT_CARE("Bedridden Patient Care", "Patient cannot move independently"),
    ICU_CRITICAL_CARE_HOME("ICU / Critical Care at Home", "Hospital-like critical care at home"),
    SHORT_TERM_NURSING("Short-Term Nursing Services", "Temporary or one-time medical needs"),
    SPECIAL_NEEDS_CARE("Special Needs Care", "Patients with disabilities or special conditions");

    private final String displayName;
    private final String description;

    ServiceCategory(String displayName, String description) {
        this.displayName = displayName;
        this.description = description;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getDescription() {
        return description;
    }
}