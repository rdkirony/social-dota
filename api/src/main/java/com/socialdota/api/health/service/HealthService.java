package com.socialdota.api.health.service;

import com.socialdota.api.health.record.DatabaseHealthResponse;
import com.socialdota.api.health.record.HealthResponse;
import org.springframework.boot.health.actuate.endpoint.CompositeHealthDescriptor;
import org.springframework.boot.health.actuate.endpoint.HealthDescriptor;
import org.springframework.boot.health.actuate.endpoint.HealthEndpoint;
import org.springframework.boot.health.actuate.endpoint.IndicatedHealthDescriptor;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Map;

@Service
public class HealthService {

    private static final String DATABASE_COMPONENT = "db";
    private static final String DATABASE_NOT_CONFIGURED_REASON = "Database health contributor is not available";

    private final HealthEndpoint healthEndpoint;

    public HealthService(final HealthEndpoint healthEndpoint) {
        this.healthEndpoint = healthEndpoint;
    }

    public HealthResponse health() {
        return new HealthResponse(200, OffsetDateTime.now(ZoneOffset.UTC), databaseHealth());
    }

    private DatabaseHealthResponse databaseHealth() {
        final HealthDescriptor descriptor = healthEndpoint.health();
        if (descriptor instanceof CompositeHealthDescriptor compositeHealthDescriptor) {
            final HealthDescriptor databaseDescriptor =
                    compositeHealthDescriptor.getComponents().get(DATABASE_COMPONENT);
            if (databaseDescriptor != null) {
                return new DatabaseHealthResponse(
                        DATABASE_COMPONENT,
                        databaseDescriptor.getStatus().getCode(),
                        extractDetails(databaseDescriptor)
                );
            }
        }

        return new DatabaseHealthResponse(
                DATABASE_COMPONENT,
                "NOT_CONFIGURED",
                Map.of("reason", DATABASE_NOT_CONFIGURED_REASON)
        );
    }

    private Map<String, Object> extractDetails(final HealthDescriptor descriptor) {
        if (descriptor instanceof IndicatedHealthDescriptor indicatedHealthDescriptor) {
            return Map.copyOf(indicatedHealthDescriptor.getDetails());
        }
        if (descriptor instanceof CompositeHealthDescriptor compositeHealthDescriptor) {
            return Map.copyOf(compositeHealthDescriptor.getDetails());
        }
        return Map.of();
    }
}
