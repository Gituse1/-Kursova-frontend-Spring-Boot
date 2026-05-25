package com.example.Extract_program_cursova.service;

import com.example.Extract_program_cursova.Repository.*;
import com.example.Extract_program_cursova.dto.generation.*;
import com.example.Extract_program_cursova.dto.statement.GenerateStatementRequest;
import com.example.Extract_program_cursova.dto.statement.StatementDto;
import com.example.Extract_program_cursova.entity.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StatementService {

    private final StatementRepository statementRepository;
    private final TransactionRepository transactionRepository;
    private final CardRepository cardRepository;
    private final UserRepository userRepository;
    private final PdfGenerationService pdfGenerationService;
    private final CsvGenerationService csvGenerationService;
    private final ExcelGenerationService excelGenerationService;
    private final EmailService emailService;

    @Transactional
    public byte[] generateStatement(String username,
                                    Long cardId,
                                    GenerateStatementRequest request) {
        Card card = validateCardOwnership(username, cardId);
        User user = getUser(username);

        List<Transaction> transactions = transactionRepository
                .findByCardIdAndTransactionDateBetween(
                        cardId,
                        request.getPeriodStart().atStartOfDay(),
                        request.getPeriodEnd().atTime(23, 59, 59)
                );

        byte[] fileBytes = generateFile(card, transactions, request);


        Statement statement = Statement.builder()
                .card(card)
                .periodStart(request.getPeriodStart())
                .periodEnd(request.getPeriodEnd())
                .format(request.getFormat())
                .filePath("generated").build();
        statementRepository.save(statement);

        // Відправка на email якщо потрібно
        if (request.isSendToEmail()) {
            emailService.sendStatementEmail(
                    user.getEmail(),
                    fileBytes,
                    buildFileName(request.getFormat(),
                            request.getPeriodStart(),
                            request.getPeriodEnd()),
                    getContentType(request.getFormat())
            );
        }

        return fileBytes;
    }

    public List<StatementDto> getStatementHistory(String username, Long cardId) {
        validateCardOwnership(username, cardId);
        return statementRepository.findByCardIdOrderByGeneratedAtDesc(cardId)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private byte[] generateFile(Card card,
                                List<Transaction> transactions,
                                GenerateStatementRequest request) {
        return switch (request.getFormat()) {
            case PDF -> pdfGenerationService.generateStatement(
                    card, transactions,
                    request.getPeriodStart(),
                    request.getPeriodEnd());
            case CSV -> csvGenerationService.generateStatement(
                    card, transactions);
            case EXCEL -> excelGenerationService.generateStatement(
                    card, transactions);
        };
    }

    private String buildFileName(StatementFormat format,
                                 LocalDate start,
                                 LocalDate end) {
        return "statement_" + start + "_" + end + switch (format) {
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

    private Card validateCardOwnership(String username, Long cardId) {
        User user = getUser(username);
        return cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));
    }

    private User getUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + username));
    }

    private StatementDto mapToDto(Statement s) {

        return StatementDto.builder()
                .id(s.getId())
                .cardId(s.getCard().getId())
                .periodStart(s.getPeriodStart())
                .periodEnd(s.getPeriodEnd())
                .generatedAt(s.getGeneratedAt())
                .filePath(s.getFilePath())
                .format(s.getFormat()).build();
    }
}