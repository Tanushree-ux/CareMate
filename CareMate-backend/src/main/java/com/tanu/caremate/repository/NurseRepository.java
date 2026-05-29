package com.tanu.caremate.repository;

import com.tanu.caremate.entity.NurseEntity;
import com.tanu.caremate.enums.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NurseRepository extends JpaRepository<NurseEntity, Long> {

    // ===========================================================================
    // BASIC LOOKUPS
    // ===========================================================================
    Optional<NurseEntity> findByEmail(String email);
    Optional<NurseEntity> findByMobileNo(String mobileNo);
    Optional<NurseEntity> findByNursingRegistrationNumber(String registrationNumber);

    boolean existsByEmail(String email);
    boolean existsByMobileNo(String mobileNo);
    boolean existsByNursingRegistrationNumber(String registrationNumber);

    // ===========================================================================
    // VERIFICATION STATUS QUERIES
    // ===========================================================================
    Page<NurseEntity> findByVerificationStatus(NurseVerificationStatus status, Pageable pageable);
    List<NurseEntity> findByVerificationStatus(NurseVerificationStatus status);
    Long countByVerificationStatus(NurseVerificationStatus status);

    // ===========================================================================
    // ACTIVE STATUS QUERIES
    // ===========================================================================
    Long countByIsActive(Boolean isActive);
    Page<NurseEntity> findByIsActive(Boolean isActive, Pageable pageable);
    Long countByStatusAndIsActive(NurseStatus status, Boolean isActive);

    // ===========================================================================
    // NURSE SEARCH — Available verified nurses (patient-side browsing)
    // ===========================================================================
    @Query("""
        SELECT DISTINCT n FROM NurseEntity n
        WHERE n.isActive = true
        AND n.verificationStatus = 'VERIFIED'
        AND (:status IS NULL OR n.status = :status)
        AND (:nurseType IS NULL OR n.nurseType = :nurseType)
        AND (:gender IS NULL OR n.gender = :gender)
        AND (:minExperience IS NULL OR n.yearsOfExperience >= :minExperience)
        """)
    Page<NurseEntity> searchAvailableNurses(
            @Param("status") NurseStatus status,
            @Param("nurseType") NurseType nurseType,
            @Param("gender") NurseGender gender,
            @Param("minExperience") Integer minExperience,
            Pageable pageable
    );

    // Search by service category
    @Query("""
        SELECT DISTINCT n FROM NurseEntity n
        JOIN n.serviceCategories sc
        WHERE n.isActive = true
        AND n.verificationStatus = 'VERIFIED'
        AND n.status = 'AVAILABLE'
        AND sc = :serviceCategory
        """)
    Page<NurseEntity> findByServiceCategory(
            @Param("serviceCategory") ServiceCategory serviceCategory,
            Pageable pageable
    );

    // Search by patient category specialization
    @Query("""
        SELECT DISTINCT n FROM NurseEntity n
        JOIN n.specializations s
        WHERE n.isActive = true
        AND n.verificationStatus = 'VERIFIED'
        AND n.status = 'AVAILABLE'
        AND s = :patientCategory
        """)
    Page<NurseEntity> findByPatientCategorySpecialization(
            @Param("patientCategory") PatientCategory patientCategory,
            Pageable pageable
    );

    // Search by booking duration
    @Query("""
        SELECT DISTINCT n FROM NurseEntity n
        JOIN n.availableBookingDurations bd
        WHERE n.isActive = true
        AND n.verificationStatus = 'VERIFIED'
        AND n.status = 'AVAILABLE'
        AND bd = :bookingDuration
        """)
    Page<NurseEntity> findByBookingDuration(
            @Param("bookingDuration") BookingDuration bookingDuration,
            Pageable pageable
    );
}