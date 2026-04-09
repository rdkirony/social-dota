package com.socialdota.api.core.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.accept.ApiVersionResolver;
import org.springframework.web.accept.HeaderApiVersionResolver;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
class ApiVersioningConfig implements WebMvcConfigurer {

    private static final String API_VERSION_HEADER = "API-Version";

    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        configurer.useVersionResolver(new ApiOnlyHeaderVersionResolver())
                .setVersionRequired(true)
                .addSupportedVersions("1.0");
    }

    static class ApiOnlyHeaderVersionResolver implements ApiVersionResolver {

        private final HeaderApiVersionResolver delegate = new HeaderApiVersionResolver(API_VERSION_HEADER);

        @Override
        public String resolveVersion(HttpServletRequest request) {
            String path = request.getRequestURI();
            if (path != null && path.startsWith("/api")) {
                return delegate.resolveVersion(request);
            }
            return "1.0";
        }
    }
}
