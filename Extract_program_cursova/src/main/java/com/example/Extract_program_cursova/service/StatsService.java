package com.example.Extract_program_cursova.service;


import com.example.Extract_program_cursova.Repository.CardRepository;
import com.example.Extract_program_cursova.Repository.TransactionRepository;
import com.example.Extract_program_cursova.Repository.UserRepository;
import com.example.Extract_program_cursova.dto.stats.CategoryStatsDto;
import com.example.Extract_program_cursova.dto.stats.MonthlyStatsDto;
import com.example.Extract_program_cursova.entity.User;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final TransactionRepository transactionRepository;
    private final CardRepository cardRepository;
    private final UserRepository userRepository;

    public MonthlyStatsDto getMonthlyStats(String username,
                                           Long cardId,
                                           LocalDateTime dateFrom,
                                           LocalDateTime dateTo) {
        validateCardOwnership(username, cardId);

        BigDecimal totalIncome = transactionRepository
                .findTotalByType(cardId, "CREDIT", dateFrom, dateTo);
        BigDecimal totalExpense = transactionRepository
                .findTotalByType(cardId, "DEBIT", dateFrom, dateTo);

        if (totalIncome == null) totalIncome = BigDecimal.ZERO;
        if (totalExpense == null) totalExpense = BigDecimal.ZERO;

        BigDecimal netBalance = totalIncome.subtract(totalExpense);

        List<Object[]> rawStats = transactionRepository
                .findCategoryStats(cardId, dateFrom, dateTo);

        List<CategoryStatsDto> categoryStats = rawStats.stream()
                .map(row -> new CategoryStatsDto(
                        (String) row[0],
                        (BigDecimal) row[1],
                        ((Number) row[2]).longValue()
                ))
                .collect(Collectors.toList());

        return new MonthlyStatsDto(totalIncome, totalExpense,
                netBalance, categoryStats);
    }

    private void validateCardOwnership(String username, Long cardId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + username));
        cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));
    }
}
