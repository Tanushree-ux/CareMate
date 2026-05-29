package com.tanu.caremate.repository;

import com.tanu.caremate.entity.NurseLicenseVerificationLogEntity;
import com.tanu.caremate.entity.NurseEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NurseLicenseVerificationLogRepository extends JpaRepository<NurseLicenseVerificationLogEntity, Long> {
    List<NurseLicenseVerificationLogEntity> findByNurseOrderByActionAtDesc(NurseEntity nurse);
    Page<NurseLicenseVerificationLogEntity> findByNurseOrderByActionAtDesc(NurseEntity nurse, Pageable pageable);
    Long countByNurse(NurseEntity nurse);
}