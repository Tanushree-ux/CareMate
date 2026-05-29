package com.tanu.caremate.entity;

import com.tanu.caremate.enums.BookingDuration;
import com.tanu.caremate.enums.BookingStatus;
import com.tanu.caremate.enums.ServiceCategory;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingEntity {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "patient_id", nullable = false)
        private PatientEntity patient;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "nurse_id", nullable = false)
        private NurseEntity nurse;

        // ==================== SERVICE DETAILS ====================
        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private ServiceCategory serviceCategory; // e.g. ELDERLY_CARE

        @Enumerated(EnumType.STRING)
        @Column(columnDefinition = "booking_duration_enum")
        private BookingDuration bookingDuration; // HOURLY, 8H, 12H, 24H

        @Column(length = 500)
        private String serviceDescription; // e.g. "Dementia / Alzheimer's care"

        // ==================== DATES ====================
        @Column(nullable = false)
        private LocalDate startDate;

        @Column(nullable = false)
        private LocalDate endDate;

        // ==================== PRICING ====================
        @Column(nullable = false)
        private BigDecimal totalAmount;

        @Column(nullable = false)
        private BigDecimal baseCharge;

        private BigDecimal subscriptionCharge; // discount applied from subscription plan

        // ==================== STATUS ====================
        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private BookingStatus status = BookingStatus.PENDING;

        // ==================== NOTES & REPORTS ====================
        @Column(length = 1000)
        private String patientNotes;

        @Column(length = 1000)
        private String nurseNotes;

        @Column(length = 2000)
        private String careReport;

        // ==================== TIMESTAMPS ====================
        private LocalDateTime acceptedAt;

        private LocalDateTime rejectedAt;

        private LocalDateTime completedAt;

        @Column(length = 500)
        private String rejectionReason;

        @CreationTimestamp
        @Column(nullable = false, updatable = false)
        private LocalDateTime createdAt;

        @UpdateTimestamp
        private LocalDateTime updatedAt;

        @Column(name = "hours_per_day", nullable = false)
        private Integer hoursPerDay;
}