package com.example.Extract_program_cursova.service;

import com.example.Extract_program_cursova.Repository.*;
import com.example.Extract_program_cursova.dto.transaction.*;
import com.example.Extract_program_cursova.entity.*;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.formula.functions.T;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final CardRepository cardRepository;
    private final UserRepository userRepository;

    public Page<TransactionDto> getTransactions(String username,
                                                Long cardId,
                                                TransactionFilterRequest filter,
                                                Pageable pageable) {
        validateCardOwnership(username, cardId);

        return transactionRepository.findWithFilters(
                cardId,
                filter.getDateFrom(),
                filter.getDateTo(),
                filter.getTransactionType() != null ?
                        filter.getTransactionType().name() : null,
                filter.getStatus() != null ?
                        filter.getStatus().name() : null,
                filter.getCategory(),
                filter.getAmountMin(),
                filter.getAmountMax(),
                filter.getMerchantName(),
                pageable
        ).map(this::mapToDto);
    }

    public TransactionDto getTransactionById(String username,
                                             Long cardId,
                                             Long transactionId) {
        validateCardOwnership(username, cardId);

        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        if (!transaction.getCard().getId().equals(cardId)) {
            throw new RuntimeException("Transaction does not belong to this card");
        }

        return mapToDto(transaction);
    }

    @Transactional
    public TransactionDto createTransaction(String username,
                                            Long cardId,
                                            CreateTransactionRequest request) {
        Card card = validateCardOwnership(username, cardId);

        if (card.getStatus() != CardStatus.ACTIVE) {
            throw new RuntimeException("Card is not active");
        }

        BigDecimal newBalance = calculateNewBalance(
                card.getAccountBalance(),
                request.getAmount(),
                request.getTransactionType()
        );


        Transaction transaction = Transaction.builder()
                .card(card)
                .transactionType(request.getTransactionType())
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .transactionDate(LocalDateTime.now())
                .description(request.getDescription())
                .merchantName(request.getMerchantName())
                .category(request.getCategory())
                .counterparty(request.getCounterparty())
                .balanceAfter(newBalance)
                .status(TransactionStatus.COMPLETED)
                .referenceNumber(UUID.randomUUID().toString()).build();

        card.setAccountBalance(newBalance);
        cardRepository.save(card);

        return mapToDto(transactionRepository.save(transaction));
    }

    private BigDecimal calculateNewBalance(BigDecimal current,
                                           BigDecimal amount,
                                           TransactionType type) {
        if (type == TransactionType.DEBIT) {
            if (current.compareTo(amount) < 0) {
                throw new RuntimeException("Insufficient funds");
            }
            return current.subtract(amount);
        }
        return current.add(amount);
    }

    private Card validateCardOwnership(String username, Long cardId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + username));

        return cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));
    }

    private TransactionDto mapToDto(Transaction t) {

        return TransactionDto.builder()
                .id(t.getId())
                .cardId(t.getCard().getId())
                .transactionType(t.getTransactionType())
                .transactionDate(t.getTransactionDate())
                .amount(t.getAmount())
                .currency(t.getCurrency())
                .description(t.getDescription())
                .merchantName(t.getMerchantName())
                .category(t.getCategory())
                .balanceAfter(t.getBalanceAfter())
                .status(t.getStatus())
                .referenceNumber(t.getReferenceNumber())
                .counterparty(t.getCounterparty()).build();
    }
}