package com.example.railwaybackend.controller.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class BookingRequests {

    public static class CreateBooking {
        @NotBlank
        public String trainId;

        @NotBlank
        public String passengerName;

        @NotNull @Min(1)
        public Integer seats;

        @NotNull @Positive
        public Double fare;

        // optional payment method
        public String paymentMethod;
    }
}
