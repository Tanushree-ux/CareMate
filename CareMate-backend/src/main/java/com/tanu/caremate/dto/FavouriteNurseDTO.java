package com.tanu.caremate.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data @NoArgsConstructor @AllArgsConstructor
public class FavouriteNurseDTO {
    private Long id;
    private Long nurseId;
    private String nurseName;
    private String nurseProfileImage;
    private Double nurseRating;
    private Integer nurseTotalReviews;
    private String nurseType;
    private Integer nurseYearsOfExperience;
    private String nurseStatus;
    private LocalDateTime addedAt;
}