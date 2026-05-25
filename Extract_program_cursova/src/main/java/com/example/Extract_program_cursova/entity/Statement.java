package com.example.Extract_program_cursova.entity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;



@Builder
@AllArgsConstructor
@Entity
@Table(name = "statements")
@Getter @Setter @NoArgsConstructor
public class Statement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "card_id", nullable = false)
    private Card card;

    @ManyToOne
    @JoinColumn(name = "transactions_id")
    private Transaction transaction;

    private LocalDate periodStart;
    private LocalDate periodEnd;

    @CreationTimestamp
    private LocalDateTime generatedAt;

    private String filePath;

    @Enumerated(EnumType.STRING)
    private StatementFormat format; // PDF, CSV, EXCEL
}