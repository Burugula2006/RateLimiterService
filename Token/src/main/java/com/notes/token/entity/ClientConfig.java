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
public class ClientConfig {

    @Id
    private String clientKey;

    private int capacity;

    private double refillRate;

    private String algorithm;

}