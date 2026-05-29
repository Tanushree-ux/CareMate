package com.tanu.caremate.enums;

public enum NurseGender {
    MALE("Male"),
    FEMALE("Female"),
    OTHER("Other"),
    ANY("No Preference");

    private final String displayName;

    NurseGender(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}