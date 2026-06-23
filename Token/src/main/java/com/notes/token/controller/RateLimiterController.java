package com.notes.token.controller;

import com.notes.token.dto.RateLimitResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.notes.token.dto.CheckRequest;
import com.notes.token.dto.CheckResponse;
import com.notes.token.service.TokenBucketService;

@Tag(name="Rate Limiter APIs")
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class RateLimiterController {

    @Autowired
    private TokenBucketService tokenBucketService;

    @Operation(
            summary="Check whether request is allowed"
    )
    @PostMapping("/check")
    public ResponseEntity<RateLimitResponse>
    checkRequest(
            @RequestBody CheckRequest request){
        CheckResponse response =
                tokenBucketService.checkRequest(
                        request.getClientKey());

        HttpHeaders headers = new HttpHeaders();

        headers.add(
                "X-RateLimit-Limit",
                String.valueOf(response.getCapacity()));

        headers.add(
                "X-RateLimit-Remaining",
                String.valueOf(
                        (int) response.getRemainingTokens()));

        headers.add(
                "X-RateLimit-Reset",
                String.valueOf(
                        System.currentTimeMillis() / 1000));

        RateLimitResponse body =
                new RateLimitResponse(
                        response.isAllowed(),
                        response.getRemainingTokens());

        if (response.isAllowed()) {

            return ResponseEntity
                    .ok()
                    .headers(headers)
                    .body(body);
        }

        return ResponseEntity
                .status(HttpStatus.TOO_MANY_REQUESTS)
                .headers(headers)
                .body(body);
    }
}