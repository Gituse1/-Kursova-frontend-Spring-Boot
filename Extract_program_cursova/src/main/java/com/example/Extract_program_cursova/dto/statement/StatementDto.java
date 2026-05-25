package com.example.Extract_program_cursova.dto.statement;

import com.example.Extract_program_cursova.entity.StatementFormat;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class StatementDto {
    private Long id;
    private Long cardId;
    private LocalDate periodStart;
    private LocalDate periodEnd;
    private LocalDateTime generatedAt;
    private String filePath;
    private StatementFormat format;
}