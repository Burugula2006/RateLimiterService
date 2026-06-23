package com.notes.token.service;

import com.notes.token.dto.CheckResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

import static org.hibernate.validator.internal.util.Contracts.assertNotNull;

@SpringBootTest
class TokenBucketServiceTest {

    @Autowired
    private TokenBucketService tokenBucketService;

    @Test
    void testRateLimiter() {

        CheckResponse response =
                tokenBucketService
                        .checkRequest("user1");

        assertNotNull(response);

    }
    @Test
    void concurrentRequests() {

        ExecutorService executor =
                Executors.newFixedThreadPool(20);

        for(int i=0;i<100;i++) {

            executor.submit(() -> {

                CheckResponse response =
                        tokenBucketService
                                .checkRequest("user1");

                System.out.println(
                        response.isAllowed());

            });
        }
    }

}