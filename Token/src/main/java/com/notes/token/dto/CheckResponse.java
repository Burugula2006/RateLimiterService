package com.notes.token.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CheckResponse {

    private boolean allowed;

    private double remainingTokens;

    private int capacity;

}