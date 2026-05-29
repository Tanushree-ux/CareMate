package com.tanu.caremate.dto;

import com.tanu.caremate.enums.BookingDuration;
import com.tanu.caremate.enums.ServiceCategory;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Data @NoArgsConstructor @AllArgsConstructor
public class PatientBookingRequest {

    @NotNull(message = "Nurse ID is required") private Long nurseId;
    @NotNull(message = "Service category is required") private ServiceCategory serviceCategory;
    @NotNull(message = "Booking duration is required") private BookingDuration bookingDuration;

    @NotBlank(message = "Service description is required")
    @Size(max = 500) private String serviceDescription;

    @NotNull(message = "Start date is required")
    @FutureOrPresent(message = "Start date must be today or in the future")
    private LocalDate startDate;

    @NotNull(message = "End date is required") private LocalDate endDate;

    @Size(max = 1000) private String patientNotes;
}