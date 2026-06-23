package com.notes.token.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RateLimitResponse {

    private boolean allowed;
    private double remainingTokens;

}