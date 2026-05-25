package com.example.Extract_program_cursova.service;

import com.example.Extract_program_cursova.Repository.CardRepository;
import com.example.Extract_program_cursova.Repository.UserRepository;
import com.example.Extract_program_cursova.dto.card.CardDto;
import com.example.Extract_program_cursova.dto.card.CreateCardRequest;
import com.example.Extract_program_cursova.dto.card.UpdateCardStatusRequest;
import com.example.Extract_program_cursova.entity.Card;
import com.example.Extract_program_cursova.entity.CardStatus;
import com.example.Extract_program_cursova.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final UserRepository userRepository;

    public List<CardDto> getUserCards(String username) {
        User user = getUser(username);
        return cardRepository.findByUserId(user.getId())
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public CardDto getCardById(String username, Long cardId) {
        User user = getUser(username);
        Card card = cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));
        return mapToDto(card);
    }

    public CardDto createCard(String username, CreateCardRequest request) {
        User user = getUser(username);

        Card card = Card.builder()
                .user(user)
                .cardType(request.getCardType())
                .expiryDate(request.getExpiryDate())
                .accountBalance(request.getAccountBalance())
                .currency(request.getCurrency())
                .status(CardStatus.ACTIVE).build();

        return mapToDto(cardRepository.save(card));
    }

    public CardDto updateCardStatus(String username, Long cardId,
                                    UpdateCardStatusRequest request) {
        User user = getUser(username);
        Card card = cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));

        card.setStatus(request.getStatus());
        return mapToDto(cardRepository.save(card));
    }

    public void deleteCard(String username, Long cardId) {
        User user = getUser(username);
        Card card = cardRepository.findByIdAndUserId(cardId, user.getId())
                .orElseThrow(() -> new RuntimeException("Card not found"));
        cardRepository.delete(card);
    }

    private User getUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + username));
    }

    private CardDto mapToDto(Card card) {

        return CardDto.builder()
                .id(card.getId())
                .cardType(card.getCardType())
                .expiryDate(card.getExpiryDate())
                .accountBalance(card.getAccountBalance())
                .currency(card.getCurrency())
                .status(card.getStatus())
                .createdAt(card.getCreatedAt()).build();
    }
}