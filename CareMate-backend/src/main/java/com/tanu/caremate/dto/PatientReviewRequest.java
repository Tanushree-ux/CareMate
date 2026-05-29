package com.tanu.caremate.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientReviewRequest {
    @NotNull(message = "Rating is required")
    @Min(value = 1) @Max(value = 5) private Integer rating;
    @Size(max = 1000) private String comment;
}