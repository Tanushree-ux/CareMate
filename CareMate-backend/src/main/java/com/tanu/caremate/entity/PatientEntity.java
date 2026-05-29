package com.tanu.caremate.entity;

import com.tanu.caremate.enums.PatientCategory;
import com.tanu.caremate.enums.UserRole;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "patients")
@Data @NoArgsConstructor @AllArgsConstructor
public class PatientEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) private String fullName;
    @Column(nullable = false, unique = true) private String mobileNo;
    @Column(nullable = false, unique = true) private String email;
    @Column(nullable = false) private String password;
    @Column(nullable = false) private Integer age;
    @Column(nullable = false) private String hospitalReportImage;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false) private PatientCategory category;

    @Column(length = 1000) private String medicalNotes;
    @Column(length = 500) private String address;
    private String city;
    private String state;
    private String pincode;

    @Column(nullable = false) private String familyMobileNo;
    @Column(nullable = false) private String familyEmail;
    private String familyContactName;
    private Long activeSubscriptionId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false) private UserRole role = UserRole.PATIENT;

    @Column(nullable = false) private Boolean isActive = true;

    @CreationTimestamp @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp private LocalDateTime updatedAt;
}