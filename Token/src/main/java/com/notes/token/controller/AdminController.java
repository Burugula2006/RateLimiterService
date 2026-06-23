
package com.notes.token.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.notes.token.dto.ConfigRequest;
import com.notes.token.entity.BucketState;
import com.notes.token.entity.ClientConfig;
import com.notes.token.repository.BucketStateRepository;
import com.notes.token.repository.ClientConfigRepository;

@Tag(name = "Admin APIs")
@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private ClientConfigRepository clientConfigRepository;

    @Autowired
    private BucketStateRepository bucketStateRepository;


    @Operation(
            summary = "Configure client bucket"
    )
    @PostMapping("/config")
    public String configureClient(
            @RequestBody ConfigRequest request) {

        // Save client configuration
        ClientConfig config = new ClientConfig(
                request.getClientKey(),
                request.getCapacity(),
                request.getRefillRate(),
                request.getAlgorithm()
        );

        clientConfigRepository.save(config);

        // Initialize bucket state
        BucketState bucketState = new BucketState(
                request.getClientKey(),
                request.getCapacity(),
                System.currentTimeMillis()
        );

        bucketStateRepository.save(bucketState);

        return "Client configured successfully";
    }
}

