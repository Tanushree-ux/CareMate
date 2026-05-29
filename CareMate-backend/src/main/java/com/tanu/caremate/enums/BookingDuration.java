package com.tanu.caremate.enums;

import java.math.BigDecimal;

public enum BookingDuration {
    HOURLY("Hourly Nurse", 1, new BigDecimal("1.00")),
    EIGHT_HOURS("8-Hour Shift", 8, new BigDecimal("0.80")),
    TWELVE_HOURS("12-Hour Shift", 12, new BigDecimal("0.70")),
    FULL_DAY("24-Hour Live-In Nurse", 24, new BigDecimal("0.60")),  // ← COMMA not semicolon
    WEEKLY("Weekly Care Package", 168, new BigDecimal("0.50")),     // ← proper values
    MONTHLY("Monthly Care Package", 720, new BigDecimal("0.40"));   // ← semicolon only at the END

    private final String displayName;
    private final int hours;
    private final BigDecimal priceMultiplier;

    BookingDuration(String displayName, int hours, BigDecimal priceMultiplier) {
        this.displayName = displayName;
        this.hours = hours;
        this.priceMultiplier = priceMultiplier;
    }

    public String getDisplayName() { return displayName; }
    public int getHours() { return hours; }
    public BigDecimal getPriceMultiplier() { return priceMultiplier; }
}