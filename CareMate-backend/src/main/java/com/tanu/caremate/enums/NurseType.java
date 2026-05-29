package com.tanu.caremate.enums;

public enum NurseType {
    ANM("Auxiliary Nurse Midwife (ANM)", "2-year diploma in nursing and midwifery"),
    GNM("General Nursing and Midwifery (GNM)", "3-year diploma in general nursing and midwifery"),
    BSC_NURSING("BSc Nursing", "4-year bachelor's degree in nursing"),
    POST_BSC_NURSING("Post Basic BSc Nursing", "2-year post-basic bachelor's in nursing"),
    MSC_NURSING("MSc Nursing", "Master's degree in nursing"),
    CRITICAL_CARE_SPECIALIST("Critical Care Specialist", "Post-basic certification in critical/ICU care"),
    PEDIATRIC_NURSE("Pediatric Nurse", "Specialization in child healthcare"),
    PSYCHIATRIC_NURSE("Psychiatric Nurse", "Specialization in mental health nursing"),
    ONCOLOGY_NURSE("Oncology Nurse", "Specialization in cancer patient care"),
    GERIATRIC_NURSE("Geriatric Nurse", "Specialization in elderly patient care"),
    MIDWIFE("Midwife", "Specialization in maternal and newborn care"),
    COMMUNITY_HEALTH_NURSE("Community Health Nurse", "Community and home health nursing");

    private final String displayName;
    private final String description;

    NurseType(String displayName, String description) {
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