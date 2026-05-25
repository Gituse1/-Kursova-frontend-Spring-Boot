package com.example.Extract_program_cursova.dto.transaction;


import com.example.Extract_program_cursova.entity.TransactionStatus;
import com.example.Extract_program_cursova.entity.TransactionType;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class TransactionFilterRequest {
    private LocalDateTime dateFrom;
    private LocalDateTime dateTo;
    private TransactionType transactionType;
    private TransactionStatus status;
    private String category;
    private BigDecimal amountMin;
    private BigDecimal amountMax;
    private String merchantName;
}