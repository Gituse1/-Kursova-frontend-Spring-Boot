package com.example.Extract_program_cursova.controller;


import com.example.Extract_program_cursova.dto.card.CardDto;
import com.example.Extract_program_cursova.dto.card.CreateCardRequest;
import com.example.Extract_program_cursova.dto.card.UpdateCardStatusRequest;
import com.example.Extract_program_cursova.service.CardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cards")
@RequiredArgsConstructor
public class CardController {

    private final CardService cardService;

    @GetMapping
    public ResponseEntity<List<CardDto>> getUserCards(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(
                cardService.getUserCards(userDetails.getUsername())
        );
    }

    @GetMapping("/{cardId}")
    public ResponseEntity<CardDto> getCardById(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId) {
        return ResponseEntity.ok(
                cardService.getCardById(userDetails.getUsername(), cardId)
        );
    }

    @PostMapping
    public ResponseEntity<CardDto> createCard(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody CreateCardRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(cardService.createCard(userDetails.getUsername(), request));
    }

    @PatchMapping("/{cardId}/status")
    public ResponseEntity<CardDto> updateCardStatus(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @Valid @RequestBody UpdateCardStatusRequest request) {
        return ResponseEntity.ok(
                cardService.updateCardStatus(userDetails.getUsername(), cardId, request)
        );
    }

    @DeleteMapping("/{cardId}")
    public ResponseEntity<Void> deleteCard(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId) {
        cardService.deleteCard(userDetails.getUsername(), cardId);
        return ResponseEntity.noContent().build();
    }
}