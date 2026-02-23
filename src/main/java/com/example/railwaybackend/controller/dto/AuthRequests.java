package com.example.railwaybackend.controller.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthRequests {

    public static class SignupRequest {
        @NotBlank @Size(min = 2, max = 100)
        public String name;

        @NotBlank @Email
        public String email;

        @NotBlank @Size(min = 6, max = 128)
        public String password;
    }

    public static class LoginRequest {
        @NotBlank @Email
        public String email;

        @NotBlank
        public String password;
    }
}
