package com.socialdota.api.health.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.client.RestTestClient;
import org.springframework.web.context.WebApplicationContext;

@SpringBootTest
class HealthControllerTest {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Test
    void shouldReturnApiStatusForSupportedVersion() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/api/health")
                .header("API-Version", "1.0")
                .accept(MediaType.APPLICATION_JSON)
                .exchange()
                .expectStatus().isOk()
                .expectHeader().contentTypeCompatibleWith(MediaType.APPLICATION_JSON)
                .expectBody()
                .jsonPath("$.status_code").isEqualTo(200)
                .jsonPath("$.updated_at").exists()
                .jsonPath("$.database.component").isEqualTo("db")
                .jsonPath("$.database.status").isEqualTo("UP");
    }

    @Test
    void shouldRejectRequestWithoutApiVersion() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/api/health")
                .accept(MediaType.APPLICATION_JSON)
                .exchange()
                .expectStatus().isBadRequest();
    }

    @Test
    void shouldReturnLocalizedErrorMessageWhenApiVersionHeaderIsMissingForBrazilianPortuguese() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/api/health")
                .header("Accept-Language", "pt-BR")
                .accept(MediaType.APPLICATION_JSON)
                .exchange()
                .expectStatus().isBadRequest()
                .expectHeader().contentTypeCompatibleWith(MediaType.APPLICATION_JSON)
                .expectBody()
                .jsonPath("$.message").isEqualTo("O cabecalho API-Version e obrigatorio.");
    }

    @Test
    void shouldReturnLocalizedErrorMessageWhenApiVersionHeaderIsMissingForEnglish() {
        RestTestClient.bindToApplicationContext(webApplicationContext)
                .build()
                .get()
                .uri("/api/health")
                .header("Accept-Language", "en")
                .accept(MediaType.APPLICATION_JSON)
                .exchange()
                .expectStatus().isBadRequest()
                .expectHeader().contentTypeCompatibleWith(MediaType.APPLICATION_JSON)
                .expectBody()
                .jsonPath("$.message").isEqualTo("The API-Version header is required.");
    }
}
