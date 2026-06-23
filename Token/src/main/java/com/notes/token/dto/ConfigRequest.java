package com.notes.token.dto;

import lombok.Data;

@Data
public class ConfigRequest {

    private String clientKey;

    private int capacity;

    private double refillRate;
    private String algorithm;

}