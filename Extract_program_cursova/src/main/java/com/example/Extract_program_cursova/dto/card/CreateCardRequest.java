package com.example.Extract_program_cursova.dto.card;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
public class CreateCardRequest {

    @NotBlank(message = "Card type is required")
    private String cardType; // VISA, MASTERCARD

    @NotNull(message = "Expiry date is required")
    private LocalDate expiryDate;

    @NotNull(message = "Initial balance is required")
    private BigDecimal accountBalance;

    @NotBlank(message = "Currency is required")
    private String currency; // UAH, USD, EUR
}