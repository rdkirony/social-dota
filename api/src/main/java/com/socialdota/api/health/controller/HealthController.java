package com.socialdota.api.health.controller;

import com.socialdota.api.health.record.HealthResponse;
import com.socialdota.api.health.service.HealthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

@RestController
class HealthController {

    private final HealthService healthService;

    HealthController(final HealthService healthService) {
        this.healthService = healthService;
    }

    @Operation(
            summary = "Check API health status",
            description = "Returns the current health status metadata for the Social Dota API.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "API health status retrieved successfully",
                            content = @Content(schema = @Schema(implementation = HealthResponse.class))
                    ),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Required API version header is missing or invalid"
                    )
            }
    )
    @GetMapping(path = "/api/health", version = "1.0")
    HealthResponse health(
            @Parameter(
                    description = "Version of the API to be used by the request.",
                    example = "1.0",
                    required = true
            )
            @RequestHeader("API-Version")
            final String apiVersion
    ) {
        return healthService.health();
    }
}
