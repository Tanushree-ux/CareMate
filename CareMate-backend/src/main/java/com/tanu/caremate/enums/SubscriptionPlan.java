package com.tanu.caremate.enums;

public enum SubscriptionPlan {
    BASIC("Basic Plan", 0, "Limited access to nurses, Basic support", 0.0),
    STANDARD("Standard Plan", 499, "Access to verified nurses, Priority support, Monthly health reports", 5.0),
    PLUS("Plus Plan", 799, "Premium nurses, 24/7 support, Weekly health reports, Emergency services", 10.0),
    PREMIUM("Premium Plan", 1499, "Dedicated nurse, 24/7 premium support, Daily health monitoring, Emergency priority", 15.0);

    private final String displayName;
    private final int monthlyPrice;
    private final String features;
    private final double discountPercent;

    SubscriptionPlan(String displayName, int monthlyPrice, String features, double discountPercent) {
        this.displayName = displayName;
        this.monthlyPrice = monthlyPrice;
        this.features = features;
        this.discountPercent = discountPercent;
    }

    public String getDisplayName() { return displayName; }
    public int getMonthlyPrice() { return monthlyPrice; }
    public String getFeatures() { return features; }
    public double getDiscountPercent() { return discountPercent; }
}