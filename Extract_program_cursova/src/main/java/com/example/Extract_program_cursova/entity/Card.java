package com.example.Extract_program_cursova.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Builder
@AllArgsConstructor
@Entity
@Table(name = "cards")
@Getter
@Setter
@NoArgsConstructor
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String cardType;       // VISA, MASTERCARD
    private LocalDate expiryDate;

    @Column(precision = 15, scale = 2)
    private BigDecimal accountBalance;

    private String currency;       // UAH, USD, EUR

    @Enumerated(EnumType.STRING)
    private CardStatus status;     // ACTIVE, BLOCKED, EXPIRED

    @CreationTimestamp
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "card", cascade = CascadeType.ALL)
    private List<Transaction> transactions;
}