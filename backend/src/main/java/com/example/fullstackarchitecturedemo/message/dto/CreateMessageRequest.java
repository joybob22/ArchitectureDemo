package com.example.fullstackarchitecturedemo.message.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateMessageRequest(
        @NotBlank(message = "Title is required.")
        @Size(max = 80, message = "Title must be 80 characters or less.")
        String title,
        @NotBlank(message = "Body is required.")
        @Size(max = 300, message = "Body must be 300 characters or less.")
        String body,
        @NotBlank(message = "Category is required.")
        @Size(max = 40, message = "Category must be 40 characters or less.")
        String category
) {
}
