package com.tanu.caremate.repository;

import com.tanu.caremate.entity.PatientEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<PatientEntity, Long> {

    // ===========================================================================
    // BASIC LOOKUPS
    // ===========================================================================
    Optional<PatientEntity> findByEmail(String email);
    Optional<PatientEntity> findByMobileNo(String mobileNo);

    boolean existsByEmail(String email);
    boolean existsByMobileNo(String mobileNo);

    // ===========================================================================
    // ACTIVE STATUS QUERIES (Admin)
    // ===========================================================================
    Page<PatientEntity> findByIsActive(Boolean isActive, Pageable pageable);
    Long countByIsActive(Boolean isActive);
}