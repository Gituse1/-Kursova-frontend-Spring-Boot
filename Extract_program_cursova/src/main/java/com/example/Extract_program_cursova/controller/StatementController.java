package com.example.Extract_program_cursova.controller;

import com.example.Extract_program_cursova.dto.statement.GenerateStatementRequest;
import com.example.Extract_program_cursova.dto.statement.StatementDto;
import com.example.Extract_program_cursova.entity.StatementFormat;
import com.example.Extract_program_cursova.service.StatementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cards/{cardId}/statements")
@RequiredArgsConstructor
public class StatementController {

    private final StatementService statementService;

    @PostMapping("/generate")
    public ResponseEntity<byte[]> generateStatement(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @Valid @RequestBody GenerateStatementRequest request) {

        byte[] fileBytes = statementService.generateStatement(
                userDetails.getUsername(), cardId, request);

        String fileName = "statement_" +
                request.getPeriodStart() + "_" +
                request.getPeriodEnd() +
                getExtension(request.getFormat());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=" + fileName)
                .contentType(MediaType.parseMediaType(
                        getContentType(request.getFormat())))
                .body(fileBytes);
    }

    @GetMapping("/history")
    public ResponseEntity<List<StatementDto>> getStatementHistory(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId) {
        return ResponseEntity.ok(
                statementService.getStatementHistory(
                        userDetails.getUsername(), cardId));
    }

    private String getExtension(StatementFormat format) {
        return switch (format) {
            case PDF -> ".pdf";
            case CSV -> ".csv";
            case EXCEL -> ".xlsx";
        };
    }

    private String getContentType(StatementFormat format) {
        return switch (format) {
            case PDF -> "application/pdf";
            case CSV -> "text/csv";
            case EXCEL ->
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        };
    }
}
