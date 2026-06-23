package com.notes.token.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notes.token.entity.ClientConfig;

public interface ClientConfigRepository
        extends JpaRepository<ClientConfig, String> {

}