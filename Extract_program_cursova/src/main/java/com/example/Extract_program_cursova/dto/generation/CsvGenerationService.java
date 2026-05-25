package com.example.Extract_program_cursova.dto.generation;

import com.example.Extract_program_cursova.entity.Card;
import com.example.Extract_program_cursova.entity.Transaction;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.PrintWriter;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class CsvGenerationService {

    private static final DateTimeFormatter FORMATTER =
            DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");

    public byte[] generateStatement(Card card, List<Transaction> transactions) {
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            PrintWriter writer = new PrintWriter(out);

            // Заголовки
            writer.println("Date,Merchant,Type,Amount,Currency," +
                    "Balance After,Status,Reference,Category");

            // Дані
            for (Transaction t : transactions) {
                writer.printf("%s,%s,%s,%s,%s,%s,%s,%s,%s%n",
                        t.getTransactionDate().format(FORMATTER),
                        nullSafe(t.getMerchantName()),
                        t.getTransactionType(),
                        t.getAmount(),
                        t.getCurrency(),
                        t.getBalanceAfter(),
                        t.getStatus(),
                        nullSafe(t.getReferenceNumber()),
                        nullSafe(t.getCategory())
                );
            }

            writer.flush();
            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate CSV", e);
        }
    }

    private String nullSafe(String value) {
        return value != null ? value : "";
    }
}
