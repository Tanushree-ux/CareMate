package com.tanu.caremate.repository;

import com.tanu.caremate.entity.BookingEntity;
import com.tanu.caremate.entity.NurseEntity;
import com.tanu.caremate.entity.PatientEntity;
import com.tanu.caremate.enums.BookingStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<BookingEntity, Long> {

    // ===========================================================================
    // NURSE-SCOPED QUERIES (used by NurseService)
    // ===========================================================================
    Page<BookingEntity> findByNurse(NurseEntity nurse, Pageable pageable);
    Page<BookingEntity> findByNurseAndStatus(NurseEntity nurse, BookingStatus status, Pageable pageable);
    Optional<BookingEntity> findByIdAndNurse(Long id, NurseEntity nurse);

    Long countByNurse(NurseEntity nurse);
    Long countByNurseAndStatus(NurseEntity nurse, BookingStatus status);

    Long countByNurseAndStatusAndCompletedAtAfter(
            NurseEntity nurse, BookingStatus status, LocalDateTime after);

    Long countByNurseAndStatusAndCompletedAtBetween(
            NurseEntity nurse, BookingStatus status,
            LocalDateTime start, LocalDateTime end);

    // ===========================================================================
    // PATIENT-SCOPED QUERIES (used by PatientService)
    // ===========================================================================
    Page<BookingEntity> findByPatient(PatientEntity patient, Pageable pageable);
    Page<BookingEntity> findByPatientAndStatus(PatientEntity patient, BookingStatus status, Pageable pageable);
    Optional<BookingEntity> findByIdAndPatient(Long id, PatientEntity patient);

    Long countByPatient(PatientEntity patient);
    Long countByPatientAndStatus(PatientEntity patient, BookingStatus status);

    boolean existsByPatientAndNurseAndStatus(
            PatientEntity patient, NurseEntity nurse, BookingStatus status);

    // ===========================================================================
    // ADMIN-SCOPED QUERIES (used by AdminService)
    // NOTE: findByNurse and findByPatient are already declared above — no duplicates
    // ===========================================================================
    Page<BookingEntity> findByStatus(BookingStatus status, Pageable pageable);

    Long countByStatus(BookingStatus status);
    Long countByCreatedAtAfter(LocalDateTime dateTime);
    Long countByCreatedAtBetween(LocalDateTime start, LocalDateTime end);

    // ===========================================================================
    // EARNINGS QUERIES — per-nurse (used by NurseService)
    // ===========================================================================

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.nurse = :nurse AND b.status = 'COMPLETED'")
    BigDecimal calculateTotalEarnings(@Param("nurse") NurseEntity nurse);

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.nurse = :nurse AND b.status = 'COMPLETED' AND b.completedAt >= :since")
    BigDecimal calculateEarningsSince(
            @Param("nurse") NurseEntity nurse,
            @Param("since") LocalDateTime since);

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.nurse = :nurse AND b.status = 'COMPLETED' " +
            "AND b.completedAt BETWEEN :start AND :end")
    BigDecimal calculateEarningsInRange(
            @Param("nurse") NurseEntity nurse,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);

    // ===========================================================================
    // REVENUE QUERIES — platform-wide (used by AdminService)
    // ===========================================================================

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.status = 'COMPLETED'")
    BigDecimal calculateTotalPlatformRevenue();

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.status = 'COMPLETED' AND b.completedAt >= :startDate")
    BigDecimal calculateRevenueThisMonth(@Param("startDate") LocalDateTime startDate);

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.status = 'COMPLETED' AND b.completedAt BETWEEN :startDate AND :endDate")
    BigDecimal calculateRevenueInRange(
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    // ===========================================================================
    // PATIENT SPENDING QUERIES (used by PatientService dashboard)
    // ===========================================================================

    @Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM BookingEntity b " +
            "WHERE b.patient = :patient AND b.status = 'COMPLETED'")
    BigDecimal calculateTotalSpend(@Param("patient") PatientEntity patient);


    // Add this to BookingRepository.java
    @Query("SELECT COUNT(DISTINCT b.nurse) FROM BookingEntity b " +
            "WHERE b.patient = :patient AND b.status = 'COMPLETED'")
    Long countDistinctNursesByPatient(@Param("patient") PatientEntity patient);
}