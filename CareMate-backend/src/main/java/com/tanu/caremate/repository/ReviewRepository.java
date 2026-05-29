package com.tanu.caremate.repository;

import com.tanu.caremate.entity.BookingEntity;
import com.tanu.caremate.entity.NurseEntity;
import com.tanu.caremate.entity.PatientEntity;
import com.tanu.caremate.entity.ReviewEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<ReviewEntity, Long> {

    // ===========================================================================
    // NURSE-SCOPED QUERIES (used by NurseService)
    // ===========================================================================

    // Get all reviews for a specific nurse (paginated, for nurse's reviews page)
    Page<ReviewEntity> findByNurse(NurseEntity nurse, Pageable pageable);

    // Find a specific review that belongs to a nurse (for nurse reply)
    Optional<ReviewEntity> findByIdAndNurse(Long id, NurseEntity nurse);

    // Count total reviews received by a nurse
    Long countByNurse(NurseEntity nurse);

    // Count reviews by star rating for a nurse (for star distribution stats)
    Long countByNurseAndRating(NurseEntity nurse, Integer rating);

    // Average rating for a nurse (returns null if no reviews)
    @Query("SELECT AVG(r.rating) FROM ReviewEntity r WHERE r.nurse = :nurse")
    Double calculateAverageRating(@Param("nurse") NurseEntity nurse);

    // ===========================================================================
    // PATIENT-SCOPED QUERIES (used by PatientService)
    // ===========================================================================

    // Get all reviews written by a patient (paginated)
    Page<ReviewEntity> findByPatient(PatientEntity patient, Pageable pageable);

    // Check if a patient has already reviewed a specific booking
    boolean existsByBookingId(Long bookingId);

    // Find review by booking (to check duplicate before submitting)
    Optional<ReviewEntity> findByBooking(BookingEntity booking);

    // ===========================================================================
    // ADMIN-SCOPED QUERIES (used by AdminService)
    // ===========================================================================

    // Platform-wide average rating across all reviews
    @Query("SELECT AVG(r.rating) FROM ReviewEntity r")
    Double calculatePlatformAverageRating();
}