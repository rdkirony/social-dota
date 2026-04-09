package com.socialdota.api.health.record;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;

import java.time.OffsetDateTime;

@Schema(name = "HealthResponse", description = "Response payload containing API health status information.")
public record HealthResponse(
        @JsonProperty("status_code")
        @Schema(
                name = "status_code",
                description = "HTTP status code returned by the API",
                example = "200"
        )
        int statusCode,
        @JsonProperty("updated_at")
        @Schema(
                name = "updated_at",
                description = "Timestamp of the latest health status update",
                example = "2026-04-02T03:00:00Z"
        )
        OffsetDateTime updatedAt,
        @JsonProperty("database")
        @Schema(
                name = "database",
                description = "Health information for the configured database component"
        )
        DatabaseHealthResponse database
) {
}
