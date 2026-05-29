// Grouped by ServiceCategory for use in dropdowns
export const SERVICE_TYPES_BY_CATEGORY = {
  POST_HOSPITAL_CARE: [
    { value: 'WOUND_DRESSING',    label: 'Wound dressing & bandage change', price: 500 },
    { value: 'INJECTION_IV',      label: 'Injection & IV administration',   price: 400 },
    { value: 'CATHETER_CARE',     label: 'Catheter care',                   price: 600 },
    { value: 'COLOSTOMY_CARE',    label: 'Colostomy / stoma care',          price: 700 },
    { value: 'VITAL_MONITORING',  label: 'Vital monitoring (BP, sugar, oxygen)', price: 500 },
    { value: 'MEDICATION_MANAGEMENT', label: 'Medication management',       price: 400 },
    { value: 'SURGICAL_RECOVERY', label: 'Surgical recovery monitoring',    price: 800 },
  ],
  ELDERLY_CARE: [
    { value: 'ELDERLY_12HR',       label: '12-hour elderly care nurse',         price: 2000 },
    { value: 'ELDERLY_24HR',       label: '24-hour live-in nurse',              price: 3500 },
    { value: 'MOBILITY_ASSISTANCE',label: 'Mobility assistance (walking, wheelchair)', price: 1500 },
    { value: 'FEEDING_ASSISTANCE', label: 'Feeding assistance',                 price: 1200 },
    { value: 'BATHING_HYGIENE',    label: 'Bathing & hygiene support',          price: 1000 },
    { value: 'COMPANIONSHIP',      label: 'Companionship & supervision',        price: 1500 },
    { value: 'DEMENTIA_CARE',      label: "Dementia / Alzheimer's care",        price: 3000 },
  ],
  CHRONIC_ILLNESS_CARE: [
    { value: 'DIABETES_CARE',       label: 'Diabetes care',                    price: 1800 },
    { value: 'BP_HEART_MONITORING', label: 'BP & heart condition monitoring',  price: 1500 },
    { value: 'STROKE_CARE',         label: 'Stroke patient care',              price: 2500 },
    { value: 'PARKINSONS_CARE',     label: "Parkinson's care",                 price: 2500 },
    { value: 'CANCER_CARE',         label: 'Cancer patient care',              price: 3000 },
    { value: 'KIDNEY_CARE',         label: 'Kidney disease care',              price: 2200 },
  ],
  MOTHER_BABY_CARE: [
    { value: 'POSTNATAL_CARE',         label: 'Postnatal mother care',       price: 2000 },
    { value: 'NEWBORN_CARE',           label: 'Newborn baby care',           price: 1800 },
    { value: 'BREASTFEEDING_SUPPORT',  label: 'Breastfeeding support',       price: 1000 },
    { value: 'BABY_MASSAGE',           label: 'Baby massage & hygiene',      price: 800  },
    { value: 'MOTHER_RECOVERY',        label: 'Mother recovery monitoring',  price: 1500 },
  ],
  BEDRIDDEN_PATIENT_CARE: [
    { value: 'BED_SORE_CARE',      label: 'Bed sore prevention & care', price: 1500 },
    { value: 'POSITION_CHANGING',  label: 'Position changing',          price: 1200 },
    { value: 'TUBE_FEEDING',       label: 'Feeding through tube',       price: 1500 },
    { value: 'URINE_STOOL_CARE',   label: 'Urine & stool care',         price: 1200 },
    { value: 'FULLTIME_BEDSIDE',   label: 'Full-time bedside nurse',    price: 3500 },
  ],
  ICU_CRITICAL_CARE_HOME: [
    { value: 'ICU_TRAINED_NURSE',   label: 'ICU-trained nurse',         price: 5000 },
    { value: 'VENTILATOR_CARE',     label: 'Ventilator care',           price: 6000 },
    { value: 'TRACHEOSTOMY_CARE',   label: 'Tracheostomy care',         price: 4500 },
    { value: 'OXYGEN_RESPIRATORY',  label: 'Oxygen & respiratory care', price: 3500 },
    { value: 'EMERGENCY_MONITORING',label: 'Emergency monitoring',      price: 5000 },
  ],
  SHORT_TERM_NURSING: [
    { value: 'INJECTION_HOME',    label: 'Injection at home',       price: 300 },
    { value: 'IV_FLUIDS_HOME',    label: 'IV fluids at home',       price: 500 },
    { value: 'SAMPLE_COLLECTION', label: 'Sample collection',       price: 200 },
    { value: 'VACCINATION_HOME',  label: 'Vaccination at home',     price: 400 },
    { value: 'STITCH_REMOVAL',    label: 'Dressing & stitch removal', price: 400 },
  ],
  SPECIAL_NEEDS_CARE: [
    { value: 'PHYSICALLY_DISABLED',  label: 'Physically disabled care',        price: 2500 },
    { value: 'MENTALLY_CHALLENGED',  label: 'Mentally challenged patient care', price: 2800 },
    { value: 'AUTISM_SUPPORT',       label: 'Autism support care',             price: 3000 },
    { value: 'REHABILITATION',       label: 'Rehabilitation assistance',        price: 2200 },
  ],
}

// Flat list for search/filter
export const ALL_SERVICE_TYPES = Object.values(SERVICE_TYPES_BY_CATEGORY).flat()
