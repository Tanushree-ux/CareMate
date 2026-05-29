package com.tanu.caremate.repository;

import com.tanu.caremate.entity.PatientEntity;
import com.tanu.caremate.entity.SubscriptionEntity;
import com.tanu.caremate.enums.SubscriptionPlan;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<SubscriptionEntity, Long> {

    // ===========================================================================
    // PATIENT-SCOPED QUERIES (used by PatientService)
    // ===========================================================================

    // Get the current active subscription for a patient
    Optional<SubscriptionEntity> findByPatientAndIsActiveTrue(PatientEntity patient);

    // Get all subscriptions for a patient (history), newest first
    List<SubscriptionEntity> findByPatientOrderByCreatedAtDesc(PatientEntity patient);

    // Get subscriptions for a patient paginated (used by admin viewing a patient's history)
    Page<SubscriptionEntity> findByPatientOrderByCreatedAtDesc(PatientEntity patient, Pageable pageable);

    // ===========================================================================
    // ADMIN-SCOPED QUERIES (used by AdminService)
    // ===========================================================================

    // All currently active subscriptions (paginated)
    Page<SubscriptionEntity> findByIsActiveTrue(Pageable pageable);

    // Count all active subscriptions (for dashboard total)
    Long countByIsActiveTrue();

    // Count active subscriptions by plan (for dashboard breakdown by plan tier)
    Long countByPlanAndIsActiveTrue(SubscriptionPlan plan);
}