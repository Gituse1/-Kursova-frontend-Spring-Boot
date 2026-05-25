package com.example.Extract_program_cursova.dto.statement;


import com.example.Extract_program_cursova.entity.StatementFormat;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class GenerateStatementRequest {

    @NotNull(message = "Period start is required")
    private LocalDate periodStart;

    @NotNull(message = "Period end is required")
    private LocalDate periodEnd;

    @NotNull(message = "Format is required")
    private StatementFormat format;

    private boolean sendToEmail = false;
}