package com.tanu.caremate.dto;

import com.tanu.caremate.enums.BookingDuration;
import com.tanu.caremate.enums.BookingStatus;
import com.tanu.caremate.enums.ServiceCategory;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
        private Long id;

        // Patient info
        private Long patientId;
        private String patientName;
        private String patientEmail;
        private String patientMobile;

        // Nurse info
        private Long nurseId;
        private String nurseName;
        private String nurseEmail;
        private String nurseMobile;

        // Booking details
        private LocalDate startDate;
        private LocalDate endDate;
        private ServiceCategory serviceCategory;
        private BookingDuration bookingDuration;
        private String serviceDescription; // specific sub-service requested



        // Pricing
        private BigDecimal totalAmount;
        private BigDecimal baseCharge;
        private BigDecimal subscriptionDiscount;

        // Status
        private BookingStatus status;

        // Notes & Reports
        private String patientNotes;
        private String nurseNotes;
        private String careReport;

        // Timestamps
        private LocalDateTime acceptedAt;
        private LocalDateTime rejectedAt;
        private LocalDateTime completedAt;
        private String rejectionReason;
        private LocalDateTime createdAt;
}