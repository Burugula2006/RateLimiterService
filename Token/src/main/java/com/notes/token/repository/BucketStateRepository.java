package com.notes.token.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notes.token.entity.BucketState;

public interface BucketStateRepository
        extends JpaRepository<BucketState, String> {

}