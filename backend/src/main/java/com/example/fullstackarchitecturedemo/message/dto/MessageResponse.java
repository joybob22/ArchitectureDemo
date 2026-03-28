package com.example.fullstackarchitecturedemo.message.dto;

import java.time.LocalDateTime;

public record MessageResponse(
        Long id,
        String title,
        String body,
        String category,
        LocalDateTime createdAt
) {
}
