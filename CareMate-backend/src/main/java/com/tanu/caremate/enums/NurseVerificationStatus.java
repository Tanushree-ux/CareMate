package com.tanu.caremate.enums;

public enum NurseVerificationStatus {
    PENDING_VERIFICATION,   // Submitted, waiting for admin review
    UNDER_REVIEW,           // Admin is reviewing the documents
    VERIFIED,               // License verified, nurse can take bookings
    REJECTED,               // Verification rejected (invalid or fake docs)
    EXPIRED                 // License expired, needs renewal
}