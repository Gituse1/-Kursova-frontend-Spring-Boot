package com.example.Extract_program_cursova.dto.user;


import jakarta.validation.constraints.Email;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class UpdateProfileRequest {

    @Email(message = "Invalid email format")
    private String email;

    private String fullName;
    private String phone;
    private LocalDate dateOfBirth;
}