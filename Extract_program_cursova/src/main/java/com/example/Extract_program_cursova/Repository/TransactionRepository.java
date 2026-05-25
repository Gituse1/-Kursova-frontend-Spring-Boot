package com.example.Extract_program_cursova.Repository;


import com.example.Extract_program_cursova.entity.Transaction;
import com.example.Extract_program_cursova.entity.TransactionStatus;
import com.example.Extract_program_cursova.entity.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByCardId(Long cardId);

    List<Transaction> findByCardIdAndTransactionDateBetween(
            Long cardId,
            LocalDateTime start,
            LocalDateTime end
    );

    @Query(value = """
    SELECT * FROM transactions t
    WHERE t.card_id = :cardId
    AND (CAST(:dateFrom AS TIMESTAMP) IS NULL OR t.transaction_date >= CAST(:dateFrom AS TIMESTAMP))
    AND (CAST(:dateTo AS TIMESTAMP) IS NULL OR t.transaction_date <= CAST(:dateTo AS TIMESTAMP))
    AND (CAST(:type AS VARCHAR) IS NULL OR t.transaction_type = CAST(:type AS VARCHAR))
    AND (CAST(:status AS VARCHAR) IS NULL OR t.status = CAST(:status AS VARCHAR))
    AND (CAST(:category AS VARCHAR) IS NULL OR t.category = CAST(:category AS VARCHAR))
    AND (CAST(:amountMin AS NUMERIC) IS NULL OR t.amount >= CAST(:amountMin AS NUMERIC))
    AND (CAST(:amountMax AS NUMERIC) IS NULL OR t.amount <= CAST(:amountMax AS NUMERIC))
    AND (CAST(:merchantName AS VARCHAR) IS NULL OR t.merchant_name 
        LIKE '%' || CAST(:merchantName AS VARCHAR) || '%')
    ORDER BY t.transaction_date DESC
    """,
            countQuery = """
    SELECT COUNT(*) FROM transactions t
    WHERE t.card_id = :cardId
    AND (CAST(:dateFrom AS TIMESTAMP) IS NULL OR t.transaction_date >= CAST(:dateFrom AS TIMESTAMP))
    AND (CAST(:dateTo AS TIMESTAMP) IS NULL OR t.transaction_date <= CAST(:dateTo AS TIMESTAMP))
    AND (CAST(:type AS VARCHAR) IS NULL OR t.transaction_type = CAST(:type AS VARCHAR))
    AND (CAST(:status AS VARCHAR) IS NULL OR t.status = CAST(:status AS VARCHAR))
    AND (CAST(:category AS VARCHAR) IS NULL OR t.category = CAST(:category AS VARCHAR))
    AND (CAST(:amountMin AS NUMERIC) IS NULL OR t.amount >= CAST(:amountMin AS NUMERIC))
    AND (CAST(:amountMax AS NUMERIC) IS NULL OR t.amount <= CAST(:amountMax AS NUMERIC))
    AND (CAST(:merchantName AS VARCHAR) IS NULL OR t.merchant_name 
        LIKE '%' || CAST(:merchantName AS VARCHAR) || '%')
    """,
            nativeQuery = true)
    Page<Transaction> findWithFilters(
            @Param("cardId") Long cardId,
            @Param("dateFrom") LocalDateTime dateFrom,
            @Param("dateTo") LocalDateTime dateTo,
            @Param("type") String type,
            @Param("status") String status,
            @Param("category") String category,
            @Param("amountMin") BigDecimal amountMin,
            @Param("amountMax") BigDecimal amountMax,
            @Param("merchantName") String merchantName,
            Pageable pageable
    );

    @Query(value = """
    SELECT t.category, 
           SUM(t.amount) as totalAmount, 
           COUNT(t.id) as transactionCount
    FROM transactions t
    WHERE t.card_id = :cardId
    AND t.transaction_type = 'DEBIT'
    AND t.transaction_date >= CAST(:dateFrom AS TIMESTAMP)
    AND t.transaction_date <= CAST(:dateTo AS TIMESTAMP)
    AND t.status = 'COMPLETED'
    GROUP BY t.category
    ORDER BY totalAmount DESC
    """, nativeQuery = true)
    List<Object[]> findCategoryStats(
            @Param("cardId") Long cardId,
            @Param("dateFrom") LocalDateTime dateFrom,
            @Param("dateTo") LocalDateTime dateTo
    );

    @Query(value = """
    SELECT COALESCE(SUM(t.amount), 0)
    FROM transactions t
    WHERE t.card_id = :cardId
    AND t.transaction_type = :type
    AND t.transaction_date >= CAST(:dateFrom AS TIMESTAMP)
    AND t.transaction_date <= CAST(:dateTo AS TIMESTAMP)
    AND t.status = 'COMPLETED'
    """, nativeQuery = true)
    BigDecimal findTotalByType(
            @Param("cardId") Long cardId,
            @Param("type") String type,
            @Param("dateFrom") LocalDateTime dateFrom,
            @Param("dateTo") LocalDateTime dateTo
    );
}