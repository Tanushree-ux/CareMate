package com.tanu.caremate.enums;

public enum PaymentStatus {
    PENDING,      // Payment initiated but not completed
    PROCESSING,   // Payment being processed
    SUCCESS,      // Payment successful
    FAILED,       // Payment failed
    REFUNDED,     // Payment refunded
    CANCELLED     // Payment cancelled
}