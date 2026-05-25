package com.example.Extract_program_cursova.dto.card;


import com.example.Extract_program_cursova.entity.CardStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class CardDto {
    private Long id;
    private String cardType;
    private LocalDate expiryDate;
    private BigDecimal accountBalance;
    private String currency;
    private CardStatus status;
    private LocalDateTime createdAt;
}