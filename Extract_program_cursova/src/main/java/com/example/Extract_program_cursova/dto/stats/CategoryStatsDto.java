package com.example.Extract_program_cursova.dto.stats;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
public class CategoryStatsDto {
    private String category;
    private BigDecimal totalAmount;
    private Long transactionCount;
}