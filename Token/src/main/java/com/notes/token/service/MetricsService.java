package com.notes.token.service;

import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

@Service
public class MetricsService {

    private AtomicLong allowedRequests = new AtomicLong();

    private AtomicLong deniedRequests = new AtomicLong();

    public void incrementAllowed() {
        allowedRequests.incrementAndGet();
    }

    public void incrementDenied() {
        deniedRequests.incrementAndGet();
    }

    public long getAllowedRequests() {
        return allowedRequests.get();
    }

    public long getDeniedRequests() {
        return deniedRequests.get();
    }
    public void reset() {

        allowedRequests.set(0);

        deniedRequests.set(0);

    }

}