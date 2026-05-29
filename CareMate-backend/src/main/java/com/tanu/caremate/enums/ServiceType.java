package com.tanu.caremate.enums;

import java.math.BigDecimal;
public enum ServiceType {





        // POST_HOSPITAL_CARE services
        WOUND_DRESSING("Wound dressing & bandage change", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("500")),
        INJECTION_IV("Injection & IV administration", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("400")),
        CATHETER_CARE("Catheter care", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("600")),
        COLOSTOMY_CARE("Colostomy / stoma care", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("700")),
        VITAL_MONITORING("Vital monitoring (BP, sugar, oxygen)", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("500")),
        MEDICATION_MANAGEMENT("Medication management", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("400")),
        SURGICAL_RECOVERY("Surgical recovery monitoring", ServiceCategory.POST_HOSPITAL_CARE, new BigDecimal("800")),

        // ELDERLY_CARE services
        ELDERLY_12HR("12-hour elderly care nurse", ServiceCategory.ELDERLY_CARE, new BigDecimal("2000")),
        ELDERLY_24HR("24-hour live-in nurse", ServiceCategory.ELDERLY_CARE, new BigDecimal("3500")),
        MOBILITY_ASSISTANCE("Mobility assistance (walking, wheelchair)", ServiceCategory.ELDERLY_CARE, new BigDecimal("1500")),
        FEEDING_ASSISTANCE("Feeding assistance", ServiceCategory.ELDERLY_CARE, new BigDecimal("1200")),
        BATHING_HYGIENE("Bathing & hygiene support", ServiceCategory.ELDERLY_CARE, new BigDecimal("1000")),
        COMPANIONSHIP("Companionship & supervision", ServiceCategory.ELDERLY_CARE, new BigDecimal("1500")),
        DEMENTIA_CARE("Dementia / Alzheimer's care", ServiceCategory.ELDERLY_CARE, new BigDecimal("3000")),

        // CHRONIC_ILLNESS_CARE services
        DIABETES_CARE("Diabetes care", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("1800")),
        BP_HEART_MONITORING("BP & heart condition monitoring", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("1500")),
        STROKE_CARE("Stroke patient care", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("2500")),
        PARKINSONS_CARE("Parkinson's care", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("2500")),
        CANCER_CARE("Cancer patient care", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("3000")),
        KIDNEY_CARE("Kidney disease care", ServiceCategory.CHRONIC_ILLNESS_CARE, new BigDecimal("2200")),

        // MOTHER_BABY_CARE services
        POSTNATAL_CARE("Postnatal mother care", ServiceCategory.MOTHER_BABY_CARE, new BigDecimal("2000")),
        NEWBORN_CARE("Newborn baby care", ServiceCategory.MOTHER_BABY_CARE, new BigDecimal("1800")),
        BREASTFEEDING_SUPPORT("Breastfeeding support", ServiceCategory.MOTHER_BABY_CARE, new BigDecimal("1000")),
        BABY_MASSAGE("Baby massage & hygiene", ServiceCategory.MOTHER_BABY_CARE, new BigDecimal("800")),
        MOTHER_RECOVERY("Mother recovery monitoring", ServiceCategory.MOTHER_BABY_CARE, new BigDecimal("1500")),

        // BEDRIDDEN_PATIENT_CARE services
        BED_SORE_CARE("Bed sore prevention & care", ServiceCategory.BEDRIDDEN_PATIENT_CARE, new BigDecimal("1500")),
        POSITION_CHANGING("Position changing", ServiceCategory.BEDRIDDEN_PATIENT_CARE, new BigDecimal("1200")),
        TUBE_FEEDING("Feeding through tube", ServiceCategory.BEDRIDDEN_PATIENT_CARE, new BigDecimal("1500")),
        URINE_STOOL_CARE("Urine & stool care", ServiceCategory.BEDRIDDEN_PATIENT_CARE, new BigDecimal("1200")),
        FULLTIME_BEDSIDE("Full-time bedside nurse", ServiceCategory.BEDRIDDEN_PATIENT_CARE, new BigDecimal("3500")),

        // ICU_CRITICAL_CARE_HOME services
        ICU_TRAINED_NURSE("ICU-trained nurse", ServiceCategory.ICU_CRITICAL_CARE_HOME, new BigDecimal("5000")),
        VENTILATOR_CARE("Ventilator care", ServiceCategory.ICU_CRITICAL_CARE_HOME, new BigDecimal("6000")),
        TRACHEOSTOMY_CARE("Tracheostomy care", ServiceCategory.ICU_CRITICAL_CARE_HOME, new BigDecimal("4500")),
        OXYGEN_RESPIRATORY("Oxygen & respiratory care", ServiceCategory.ICU_CRITICAL_CARE_HOME, new BigDecimal("3500")),
        EMERGENCY_MONITORING("Emergency monitoring", ServiceCategory.ICU_CRITICAL_CARE_HOME, new BigDecimal("5000")),

        // SHORT_TERM_NURSING services
        INJECTION_HOME("Injection at home", ServiceCategory.SHORT_TERM_NURSING, new BigDecimal("300")),
        IV_FLUIDS_HOME("IV fluids at home", ServiceCategory.SHORT_TERM_NURSING, new BigDecimal("500")),
        SAMPLE_COLLECTION("Sample collection", ServiceCategory.SHORT_TERM_NURSING, new BigDecimal("200")),
        VACCINATION_HOME("Vaccination at home", ServiceCategory.SHORT_TERM_NURSING, new BigDecimal("400")),
        STITCH_REMOVAL("Dressing & stitch removal", ServiceCategory.SHORT_TERM_NURSING, new BigDecimal("400")),

        // SPECIAL_NEEDS_CARE services
        PHYSICALLY_DISABLED("Physically disabled care", ServiceCategory.SPECIAL_NEEDS_CARE, new BigDecimal("2500")),
        MENTALLY_CHALLENGED("Mentally challenged patient care", ServiceCategory.SPECIAL_NEEDS_CARE, new BigDecimal("2800")),
        AUTISM_SUPPORT("Autism support care", ServiceCategory.SPECIAL_NEEDS_CARE, new BigDecimal("3000")),
        REHABILITATION("Rehabilitation assistance", ServiceCategory.SPECIAL_NEEDS_CARE, new BigDecimal("2200"));

        private final String displayName;
        private final ServiceCategory category;
        private final BigDecimal basePrice;

        ServiceType(String displayName, ServiceCategory category, BigDecimal basePrice) {
            this.displayName = displayName;
            this.category = category;
            this.basePrice = basePrice;
        }

        public String getDisplayName() {
            return displayName;
        }

        public ServiceCategory getCategory() {
            return category;
        }

        public BigDecimal getBasePrice() {
            return basePrice;
        }
    }


