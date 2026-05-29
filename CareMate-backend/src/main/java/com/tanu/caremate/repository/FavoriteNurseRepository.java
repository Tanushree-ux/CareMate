package com.tanu.caremate.repository;

import com.tanu.caremate.entity.FavoriteNurseEntity;
import com.tanu.caremate.entity.NurseEntity;
import com.tanu.caremate.entity.PatientEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FavoriteNurseRepository extends JpaRepository<FavoriteNurseEntity, Long> {
    List<FavoriteNurseEntity> findByPatientOrderByCreatedAtDesc(PatientEntity patient);
    Optional<FavoriteNurseEntity> findByPatientAndNurse(PatientEntity patient, NurseEntity nurse);
    boolean existsByPatientAndNurse(PatientEntity patient, NurseEntity nurse);
    Long countByPatient(PatientEntity patient);
    void deleteByPatientAndNurse(PatientEntity patient, NurseEntity nurse);
    
}
