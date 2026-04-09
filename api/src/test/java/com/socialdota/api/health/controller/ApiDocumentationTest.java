package com.socialdota.api.health.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.client.RestTestClient;
import org.springframework.web.context.WebApplicationContext;

@SpringBootTest
class ApiDocumentationTest {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Test
    void shouldExposeOpenApiDocumentationForHealthEndpoint() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/v3/api-docs")
                .accept(MediaType.APPLICATION_JSON)
                .exchange()
                .expectStatus().isOk()
                .expectBody()
                .jsonPath("$.paths['/api/health'].get.summary").isEqualTo("Check API health status")
                .jsonPath("$.paths['/api/health'].get.parameters[0].name").isEqualTo("API-Version")
                .jsonPath("$.paths['/api/health'].get.responses['200'].description").isEqualTo("API health status retrieved successfully")
                .jsonPath("$.components.schemas.HealthResponse.properties.status_code.description").isEqualTo("HTTP status code returned by the API")
                .jsonPath("$.components.schemas.HealthResponse.properties.updated_at.description").isEqualTo("Timestamp of the latest health status update");
    }

    @Test
    void shouldAllowSwaggerUiWithoutApiVersionHeader() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/swagger-ui.html")
                .exchange()
                .expectStatus().is3xxRedirection();
    }
}
