package com.amir.ollama_chatbot.dto;

import java.time.LocalDateTime;

import com.amir.ollama_chatbot.entity.Role;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageDTO {

    private Long id;

    private Role role;

    private String content;

    private LocalDateTime createdAt;
    
}
