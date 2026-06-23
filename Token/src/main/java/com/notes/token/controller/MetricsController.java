package com.notes.token.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.notes.token.service.MetricsService;

@RestController
@RequestMapping("/metrics")
@CrossOrigin(origins = "http://localhost:5173")
public class MetricsController {

    @Autowired
    private MetricsService metricsService;

    @GetMapping
    public Map<String, Long> getMetrics() {

        Map<String, Long> map = new HashMap<>();

        map.put(
                "allowedRequests",
                metricsService.getAllowedRequests()
        );

        map.put(
                "deniedRequests",
                metricsService.getDeniedRequests()
        );

        return map;
    }
    @PostMapping("/reset")
    public String resetMetrics() {

        metricsService.reset();

        return "Metrics reset successfully";
    }
}