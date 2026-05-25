package com.example.Extract_program_cursova.dto.card;


import com.example.Extract_program_cursova.entity.CardStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateCardStatusRequest {

    @NotNull(message = "Status is required")
    private CardStatus status;
}
