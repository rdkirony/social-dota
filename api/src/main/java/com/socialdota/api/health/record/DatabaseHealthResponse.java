package com.socialdota.api.health.record;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.Map;

@Schema(name = "DatabaseHealthResponse", description = "Response payload containing database health information.")
public record DatabaseHealthResponse(
        @JsonProperty("component")
        @Schema(
                name = "component",
                description = "Name of the health component associated with the database",
                example = "db"
        )
        String component,
        @JsonProperty("status")
        @Schema(
                name = "status",
                description = "Current status reported for the database health component",
                example = "UP"
        )
        String status,
        @JsonProperty("details")
        @Schema(
                name = "details",
                description = "Additional database health details reported by the actuator"
        )
        Map<String, Object> details
) {
}
