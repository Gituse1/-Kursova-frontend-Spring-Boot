package com.example.Extract_program_cursova.dto.transaction;




import com.example.Extract_program_cursova.entity.TransactionStatus;
import com.example.Extract_program_cursova.entity.TransactionType;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TransactionDto {
    private Long id;
    private Long cardId;
    private TransactionType transactionType;
    private BigDecimal amount;
    private String currency;
    private LocalDateTime transactionDate;
    private String description;
    private String merchantName;
    private String category;
    private BigDecimal balanceAfter;
    private TransactionStatus status;
    private String referenceNumber;
    private String counterparty;
}