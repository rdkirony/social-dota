package com.socialdota.api.core.record;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;

import java.time.OffsetDateTime;

@Schema(name = "ApiErrorResponse", description = "Response payload containing API error information.")
public record ApiErrorResponse(
        @JsonProperty("status_code")
        @Schema(description = "HTTP status code returned by the API", example = "400")
        int statusCode,
        @JsonProperty("message")
        @Schema(description = "Localized error message returned by the API", example = "The API-Version header is required.")
        String message,
        @JsonProperty("timestamp")
        @Schema(description = "Timestamp of the error occurrence", example = "2026-04-07T01:40:34Z")
        OffsetDateTime timestamp
) {
}
