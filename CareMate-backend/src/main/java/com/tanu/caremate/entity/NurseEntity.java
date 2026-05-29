package com.tanu.caremate.entity;

import com.tanu.caremate.enums.*;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "nurses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NurseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ==================== BASIC INFO ====================
    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String mobileNo;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private Integer age;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NurseGender gender;

    // ==================== PROFILE IMAGES ====================
    @Column(nullable = false)
    private String profileImage1;

    private String profileImage2; // Optional second image

    private String aboutMe;


    // ==================== PROFESSIONAL CREDENTIALS ====================
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NurseType nurseType; // ANM, GNM, BSc Nursing, etc.

    @Column(nullable = false)
    private String educationalQualification; // Detailed qualification text

    @Column(nullable = false)
    private Integer yearsOfExperience;

    // ==================== NURSING LICENSE VERIFICATION ====================
    @Column(nullable = false, unique = true)
    private String nursingRegistrationNumber; // e.g., "WB/GNM/12345/2019"

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StateNursingCouncil stateNursingCouncil; // Which council issued the license

    @Column(nullable = false)
    private Integer registrationYear; // Year the license was issued

    @Column(nullable = false)
    private String nameAsPerCertificate; // Name exactly as on the nursing certificate

    @Column(nullable = false)
    private String nursingCertificateImage; // Uploaded certificate image path

    private String selfieWithCertificateImage; // Optional but recommended

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NurseVerificationStatus verificationStatus = NurseVerificationStatus.PENDING_VERIFICATION;

    private String verificationRejectionReason; // Admin fills this if rejected

    private LocalDateTime verifiedAt; // Timestamp when admin verified

    private Long verifiedByAdminId; // Admin who verified

    // ==================== SPECIALIZATIONS ====================
    @ElementCollection(targetClass = PatientCategory.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "nurse_specializations", joinColumns = @JoinColumn(name = "nurse_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "category")
    private Set<PatientCategory> specializations = new HashSet<>();

    @ElementCollection(targetClass = ServiceCategory.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "nurse_service_categories", joinColumns = @JoinColumn(name = "nurse_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "service_category")
    private Set<ServiceCategory> serviceCategories = new HashSet<>();

    // ==================== BOOKING PREFERENCES ====================
    @ElementCollection(targetClass = BookingDuration.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "nurse_booking_durations", joinColumns = @JoinColumn(name = "nurse_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "booking_duration")
    private Set<BookingDuration> availableBookingDurations = new HashSet<>();

    // ==================== STATUS & ROLE ====================
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NurseStatus status = NurseStatus.AVAILABLE;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role = UserRole.NURSE;

    @Column(nullable = false)
    private Boolean isActive = true;

    // ==================== TIMESTAMPS ====================
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}