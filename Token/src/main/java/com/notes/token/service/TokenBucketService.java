package com.notes.token.service;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantLock;

import com.notes.token.exception.ClientNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.notes.token.dto.CheckResponse;
import com.notes.token.entity.BucketState;
import com.notes.token.entity.ClientConfig;
import com.notes.token.repository.BucketStateRepository;
import com.notes.token.repository.ClientConfigRepository;

@Service
public class TokenBucketService {

    @Autowired
    private ClientConfigRepository clientConfigRepository;
    @Autowired
    private MetricsService metricsService;
    @Autowired
    private BucketStateRepository bucketStateRepository;

    private final ConcurrentHashMap<String, ReentrantLock> locks =
            new ConcurrentHashMap<>();


    public CheckResponse checkRequest(String clientKey) {

        ReentrantLock lock =
                locks.computeIfAbsent(clientKey, k -> new ReentrantLock());

        lock.lock();

        try {

            ClientConfig config =
                    clientConfigRepository.findById(clientKey)
                            .orElseThrow(() ->
                                    new ClientNotFoundException(
                                            "Client not configured"
                                    ));
            BucketState bucket =
                    bucketStateRepository.findById(clientKey)
                            .orElseGet(() -> {

                                BucketState state = new BucketState();

                                state.setClientKey(clientKey);
                                state.setAvailableTokens(config.getCapacity());
                                state.setLastRefillTime(System.currentTimeMillis());

                                return state;
                            });


            long currentTime = System.currentTimeMillis();

            double elapsedSeconds =
                    (currentTime - bucket.getLastRefillTime()) / 1000.0;

            double newTokens =
                    elapsedSeconds * config.getRefillRate();

            double updatedTokens =
                    Math.min(
                            config.getCapacity(),
                            bucket.getAvailableTokens() + newTokens
                    );

            bucket.setAvailableTokens(updatedTokens);
            bucket.setLastRefillTime(currentTime);


            if (bucket.getAvailableTokens() >= 1) {

                bucket.setAvailableTokens(
                        bucket.getAvailableTokens() - 1
                );

                bucketStateRepository.save(bucket);

                metricsService.incrementAllowed();

                return new CheckResponse(
                        true,
                        bucket.getAvailableTokens(),
                        config.getCapacity()
                );

            }

            bucketStateRepository.save(bucket);
            metricsService.incrementDenied();

            return new CheckResponse(
                    false,
                    bucket.getAvailableTokens(),
                    config.getCapacity()
            );
        }
        finally {

            lock.unlock();

        }
    }
}