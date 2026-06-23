package com.notes.token.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BucketState {

    @Id
    private String clientKey;

    private double availableTokens;

    private long lastRefillTime;
}