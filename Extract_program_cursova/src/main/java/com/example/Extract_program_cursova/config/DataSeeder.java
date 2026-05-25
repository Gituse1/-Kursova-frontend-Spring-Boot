package com.example.Extract_program_cursova.config;

import com.example.Extract_program_cursova.Repository.CardRepository;
import com.example.Extract_program_cursova.Repository.TransactionRepository;
import com.example.Extract_program_cursova.Repository.UserRepository;
import com.example.Extract_program_cursova.entity.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CardRepository cardRepository;
    private final TransactionRepository transactionRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        // Створюємо тестового користувача
        User user = new User();
        user.setUsername("testuser");
        user.setPassword(passwordEncoder.encode("password123"));
        user.setEmail("test@example.com");
        user.setFullName("Test User");
        user.setPhone("+380991234567");
        user.setDateOfBirth(LocalDate.of(1995, 5, 15));
        userRepository.save(user);

        // Картка 1 — VISA UAH
        Card visaCard = new Card();
        visaCard.setUser(user);
        visaCard.setCardType("VISA");
        visaCard.setExpiryDate(LocalDate.of(2027, 12, 31));
        visaCard.setAccountBalance(new BigDecimal("15000.00"));
        visaCard.setCurrency("UAH");
        visaCard.setStatus(CardStatus.ACTIVE);
        cardRepository.save(visaCard);

        // Картка 2 — MASTERCARD USD
        Card masterCard = new Card();
        masterCard.setUser(user);
        masterCard.setCardType("MASTERCARD");
        masterCard.setExpiryDate(LocalDate.of(2026, 6, 30));
        masterCard.setAccountBalance(new BigDecimal("500.00"));
        masterCard.setCurrency("USD");
        masterCard.setStatus(CardStatus.ACTIVE);
        cardRepository.save(masterCard);

        // Транзакції для VISA картки
        List<Transaction> transactions = List.of(
                buildTransaction(visaCard, TransactionType.CREDIT,
                        "5000.00", "Salary", "employer",
                        "FINANCE", "14500.00",
                        LocalDateTime.now().minusDays(30)),

                buildTransaction(visaCard, TransactionType.DEBIT,
                        "250.50", "ATB Market", "grocery",
                        "FOOD", "14249.50",
                        LocalDateTime.now().minusDays(25)),

                buildTransaction(visaCard, TransactionType.DEBIT,
                        "1200.00", "Rozetka", "electronics",
                        "SHOPPING", "13049.50",
                        LocalDateTime.now().minusDays(20)),

                buildTransaction(visaCard, TransactionType.DEBIT,
                        "89.00", "Netflix", "streaming",
                        "ENTERTAINMENT", "12960.50",
                        LocalDateTime.now().minusDays(15)),

                buildTransaction(visaCard, TransactionType.CREDIT,
                        "2500.00", "Freelance Payment", "client",
                        "FINANCE", "15460.50",
                        LocalDateTime.now().minusDays(10)),

                buildTransaction(visaCard, TransactionType.DEBIT,
                        "460.50", "Pharmacy", "health",
                        "HEALTH", "15000.00",
                        LocalDateTime.now().minusDays(5))
        );

        transactionRepository.saveAll(transactions);

        System.out.println("=== Test data created ===");
        System.out.println("Username: testuser");
        System.out.println("Password: password123");
    }

    private Transaction buildTransaction(Card card,
                                         TransactionType type,
                                         String amount,
                                         String merchantName,
                                         String counterparty,
                                         String category,
                                         String balanceAfter,
                                         LocalDateTime date) {
        Transaction t = new Transaction();
        t.setCard(card);
        t.setTransactionType(type);
        t.setAmount(new BigDecimal(amount));
        t.setCurrency(card.getCurrency());
        t.setMerchantName(merchantName);
        t.setCounterparty(counterparty);
        t.setCategory(category);
        t.setBalanceAfter(new BigDecimal(balanceAfter));
        t.setTransactionDate(date);
        t.setStatus(TransactionStatus.COMPLETED);
        t.setReferenceNumber(UUID.randomUUID().toString());
        t.setDescription(type.name() + " - " + merchantName);
        return t;
    }
}