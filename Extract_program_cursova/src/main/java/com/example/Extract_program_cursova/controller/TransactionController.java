package com.example.Extract_program_cursova.controller;

import com.example.Extract_program_cursova.dto.transaction.CreateTransactionRequest;
import com.example.Extract_program_cursova.dto.transaction.TransactionDto;
import com.example.Extract_program_cursova.dto.transaction.TransactionFilterRequest;
import com.example.Extract_program_cursova.entity.TransactionStatus;
import com.example.Extract_program_cursova.entity.TransactionType;
import com.example.Extract_program_cursova.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/cards/{cardId}/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping
    public ResponseEntity<Page<TransactionDto>> getTransactions(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @RequestParam(required = false) LocalDateTime dateFrom,
            @RequestParam(required = false) LocalDateTime dateTo,
            @RequestParam(required = false) TransactionType transactionType,
            @RequestParam(required = false) TransactionStatus status,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) BigDecimal amountMin,
            @RequestParam(required = false) BigDecimal amountMax,
            @RequestParam(required = false) String merchantName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        TransactionFilterRequest filter = new TransactionFilterRequest();
        filter.setDateFrom(dateFrom);
        filter.setDateTo(dateTo);
        filter.setTransactionType(transactionType);
        filter.setStatus(status);
        filter.setCategory(category);
        filter.setAmountMin(amountMin);
        filter.setAmountMax(amountMax);
        filter.setMerchantName(merchantName);

        Pageable pageable = PageRequest.of(page, size, Sort.unsorted());

        return ResponseEntity.ok(
                transactionService.getTransactions(
                        userDetails.getUsername(), cardId, filter, pageable)
        );
    }

    @GetMapping("/{transactionId}")
    public ResponseEntity<TransactionDto> getTransactionById(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @PathVariable Long transactionId) {
        return ResponseEntity.ok(
                transactionService.getTransactionById(
                        userDetails.getUsername(), cardId, transactionId)
        );
    }

    @PostMapping
    public ResponseEntity<TransactionDto> createTransaction(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @Valid @RequestBody CreateTransactionRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(transactionService.createTransaction(
                        userDetails.getUsername(), cardId, request));
    }
}