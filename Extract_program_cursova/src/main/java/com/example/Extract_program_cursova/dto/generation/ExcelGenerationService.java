package com.example.Extract_program_cursova.dto.generation;


import com.example.Extract_program_cursova.entity.Card;
import com.example.Extract_program_cursova.entity.Transaction;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExcelGenerationService {

    private static final DateTimeFormatter FORMATTER =
            DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");

    public byte[] generateStatement(Card card, List<Transaction> transactions) {
        try (XSSFWorkbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Statement");

            // Стиль заголовка
            CellStyle headerStyle = workbook.createCellStyle();
            org.apache.poi.ss.usermodel.Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Інформація про картку
            Row infoRow = sheet.createRow(0);
            infoRow.createCell(0).setCellValue("Card Type:");
            infoRow.createCell(1).setCellValue(card.getCardType());

            Row balanceRow = sheet.createRow(1);
            balanceRow.createCell(0).setCellValue("Balance:");
            balanceRow.createCell(1).setCellValue(
                    card.getAccountBalance().doubleValue());

            Row currencyRow = sheet.createRow(2);
            currencyRow.createCell(0).setCellValue("Currency:");
            currencyRow.createCell(1).setCellValue(card.getCurrency());

            // Порожній рядок
            sheet.createRow(3);

            // Заголовки таблиці
            String[] headers = {"Date", "Merchant", "Type",
                    "Amount", "Currency", "Balance After",
                    "Status", "Category", "Reference"};

            Row headerRow = sheet.createRow(4);
            for (int i = 0; i < headers.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(headers[i]);
                cell.setCellStyle(headerStyle);
            }

            // Дані транзакцій
            int rowNum = 5;
            for (Transaction t : transactions) {
                Row row = sheet.createRow(rowNum++);
                row.createCell(0).setCellValue(
                        t.getTransactionDate().format(FORMATTER));
                row.createCell(1).setCellValue(
                        t.getMerchantName() != null ? t.getMerchantName() : "");
                row.createCell(2).setCellValue(t.getTransactionType().name());
                row.createCell(3).setCellValue(t.getAmount().doubleValue());
                row.createCell(4).setCellValue(t.getCurrency());
                row.createCell(5).setCellValue(t.getBalanceAfter().doubleValue());
                row.createCell(6).setCellValue(t.getStatus().name());
                row.createCell(7).setCellValue(
                        t.getCategory() != null ? t.getCategory() : "");
                row.createCell(8).setCellValue(
                        t.getReferenceNumber() != null ? t.getReferenceNumber() : "");
            }

            // Автоширина колонок
            for (int i = 0; i < headers.length; i++) {
                sheet.autoSizeColumn(i);
            }

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);
            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate Excel", e);
        }
    }
}
