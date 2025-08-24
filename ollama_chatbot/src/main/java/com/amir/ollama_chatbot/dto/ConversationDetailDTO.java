package com.amir.ollama_chatbot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversationDetailDTO {

    private Long id;

    private String title;

    private LocalDateTime createdAt;

    private List<MessageDTO> messages;
}