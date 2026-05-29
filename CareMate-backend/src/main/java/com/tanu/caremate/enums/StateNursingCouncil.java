package com.tanu.caremate.enums;

public enum StateNursingCouncil {
    ANDHRA_PRADESH("Andhra Pradesh Nurses and Midwives Council"),
    ARUNACHAL_PRADESH("Arunachal Pradesh Nurses and Midwives Council"),
    ASSAM("Assam Nurses, Midwives and Health Visitors Council"),
    BIHAR("Bihar Nurses and Midwives Council"),
    CHHATTISGARH("Chhattisgarh Nursing Registration Council"),
    GOA("Goa Nurses and Midwives Council"),
    GUJARAT("Gujarat Nursing Council"),
    HARYANA("Haryana Nurses Registration Council"),
    HIMACHAL_PRADESH("Himachal Pradesh Nurses Registration Council"),
    JHARKHAND("Jharkhand Nurses and Midwives Council"),
    KARNATAKA("Karnataka Nursing Council"),
    KERALA("Kerala Nurses and Midwives Council"),
    MADHYA_PRADESH("Madhya Pradesh Nurses Registration Council"),
    MAHARASHTRA("Maharashtra Nursing Council"),
    MANIPUR("Manipur Nurses Registration Council"),
    MEGHALAYA("Meghalaya Nurses Registration Council"),
    MIZORAM("Mizoram Nurses Registration Council"),
    NAGALAND("Nagaland Nurses Registration Council"),
    ODISHA("Odisha Nursing Council"),
    PUNJAB("Punjab Nurses Registration Council"),
    RAJASTHAN("Rajasthan Nurses and Midwives Council"),
    SIKKIM("Sikkim Nursing Council"),
    TAMIL_NADU("Tamil Nadu Nurses and Midwives Council"),
    TELANGANA("Telangana State Nurses and Midwives Council"),
    TRIPURA("Tripura State Nurses and Midwives Council"),
    UTTAR_PRADESH("Uttar Pradesh State Nurses and Midwives Council"),
    UTTARAKHAND("Uttarakhand Nurses Registration Council"),
    WEST_BENGAL("West Bengal Nurses Registration Council"),
    DELHI("Delhi Nursing Council"),
    JAMMU_KASHMIR("Jammu and Kashmir Nursing Council"),
    LADAKH("Ladakh Nursing Council"),
    PUDUCHERRY("Puducherry Nurses and Midwives Council"),
    CHANDIGARH("Chandigarh Nurses Registration Council"),
    INDIAN_NURSING_COUNCIL("Indian Nursing Council (INC - Central)");

    private final String displayName;

    StateNursingCouncil(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}