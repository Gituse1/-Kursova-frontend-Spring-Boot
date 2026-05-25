package com.example.Extract_program_cursova.service;


import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendStatementEmail(String toEmail,
                                   byte[] fileBytes,
                                   String fileName,
                                   String contentType) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(toEmail);
            helper.setSubject("Your Account Statement");
            helper.setText("""
                    Dear Customer,
                    
                    Please find your account statement attached to this email.
                    
                    Best regards,
                    Banking System
                    """);

            helper.addAttachment(fileName, () ->
                    new java.io.ByteArrayInputStream(fileBytes), contentType);

            mailSender.send(message);

        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }
}