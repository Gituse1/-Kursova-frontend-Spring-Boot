package com.example.Extract_program_cursova.dto.generation;

import com.example.Extract_program_cursova.entity.Card;
import com.example.Extract_program_cursova.entity.Transaction;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class PdfGenerationService {

    private static final DateTimeFormatter FORMATTER =
            DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");
    private static final DateTimeFormatter DATE_FORMATTER =
            DateTimeFormatter.ofPattern("dd.MM.yyyy");

    public byte[] generateStatement(Card card,
                                    List<Transaction> transactions,
                                    LocalDate periodStart,
                                    LocalDate periodEnd) {
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            Document document = new Document();
            PdfWriter.getInstance(document, out);
            document.open();

            // Заголовок
            Font titleFont = new Font(Font.FontFamily.HELVETICA, 18, Font.BOLD);
            Paragraph title = new Paragraph("Account Statement", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);
            document.add(Chunk.NEWLINE);

            // Інформація про картку
            Font boldFont = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
            Font normalFont = new Font(Font.FontFamily.HELVETICA, 12);

            document.add(new Paragraph("Card Type: " +
                    card.getCardType(), boldFont));
            document.add(new Paragraph("Currency: " +
                    card.getCurrency(), normalFont));
            document.add(new Paragraph("Balance: " +
                    card.getAccountBalance() + " " + card.getCurrency(), normalFont));
            document.add(new Paragraph("Period: " +
                    periodStart.format(DATE_FORMATTER) + " - " +
                    periodEnd.format(DATE_FORMATTER), normalFont));
            document.add(Chunk.NEWLINE);

            // Таблиця транзакцій
            PdfPTable table = new PdfPTable(6);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{2f, 1.5f, 1f, 2f, 2f, 1.5f});

            addTableHeader(table, boldFont);

            for (Transaction t : transactions) {
                table.addCell(new Phrase(
                        t.getTransactionDate().format(FORMATTER), normalFont));
                table.addCell(new Phrase(
                        t.getMerchantName() != null ? t.getMerchantName() : "-",
                        normalFont));
                table.addCell(new Phrase(
                        t.getTransactionType().name(), normalFont));
                table.addCell(new Phrase(
                        t.getAmount().toString() + " " + t.getCurrency(),
                        normalFont));
                table.addCell(new Phrase(
                        t.getBalanceAfter().toString(), normalFont));
                table.addCell(new Phrase(
                        t.getStatus().name(), normalFont));
            }

            document.add(table);
            document.close();

            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate PDF", e);
        }
    }

    private void addTableHeader(PdfPTable table, Font font) {
        String[] headers = {"Date", "Merchant",
                "Type", "Amount", "Balance After", "Status"};
        for (String header : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(header, font));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            cell.setPadding(5);
            table.addCell(cell);
        }
    }
}