package com.example.Extract_program_cursova.controller;


import com.example.Extract_program_cursova.dto.stats.MonthlyStatsDto;
import com.example.Extract_program_cursova.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/cards/{cardId}/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    @GetMapping("/monthly")
    public ResponseEntity<MonthlyStatsDto> getMonthlyStats(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long cardId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime dateFrom,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime dateTo) {
        return ResponseEntity.ok(
                statsService.getMonthlyStats(
                        userDetails.getUsername(), cardId, dateFrom, dateTo)
        );
    }
}
