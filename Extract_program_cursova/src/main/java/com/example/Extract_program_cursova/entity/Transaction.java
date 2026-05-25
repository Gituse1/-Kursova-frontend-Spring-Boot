package com.example.Extract_program_cursova.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@Entity
@Table(name = "transactions")
@Getter @Setter @NoArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "card_id", nullable = false)
    private Card card;

    @Enumerated(EnumType.STRING)
    private TransactionType transactionType; // DEBIT, CREDIT

    @Column(precision = 15, scale = 2)
    private BigDecimal amount;

    private String currency;
    private LocalDateTime transactionDate;
    private String description;
    private String merchantName;
    private String category;

    @Column(precision = 15, scale = 2)
    private BigDecimal balanceAfter;

    @Enumerated(EnumType.STRING)
    private TransactionStatus status; // COMPLETED, PENDING, FAILED

    private String referenceNumber;
    private String counterparty;
}