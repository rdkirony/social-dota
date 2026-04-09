package com.socialdota.api.core.exception;

import com.socialdota.api.core.record.ApiErrorResponse;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.accept.MissingApiVersionException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;

@RestControllerAdvice
class ApiExceptionHandler {

    private static final String API_VERSION_REQUIRED_MESSAGE = "error.api-version.required";

    private final MessageSource messageSource;

    ApiExceptionHandler(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    @ExceptionHandler(MissingApiVersionException.class)
    ResponseEntity<ApiErrorResponse> handleMissingApiVersion(MissingApiVersionException exception) {
        String message = messageSource.getMessage(
                API_VERSION_REQUIRED_MESSAGE,
                null,
                LocaleContextHolder.getLocale()
        );

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiErrorResponse(
                        HttpStatus.BAD_REQUEST.value(),
                        message,
                        OffsetDateTime.now(ZoneOffset.UTC)
                ));
    }
}
