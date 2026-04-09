# AGENTS.md

## Backend scope

This file applies to work under `/api`.

## Stack

- Java 25
- Spring Boot 4.0.5
- PostgreSQL

When selecting Spring libraries or examples, prefer versions and APIs compatible with Spring Boot 4.

## Architecture

This backend must follow **Package by Feature** as the primary organization model.

Expected package structure:

- <feature-name>/
  - controller/
  - service/
  - repository/
  - entity/
  - dto/
  - record/
  - config/
  - exception/

Prefer grouping code by business feature or domain area rather than by technical layer across the entire application.

Each feature should contain its own layers whenever applicable, keeping related code close together and easier to maintain.

## Java code style

- Prefer using `final` by default for method parameters and local variables.
- If a parameter or local variable does not need reassignment, declare it as `final`.
- Only avoid `final` when reassignment is necessary or when it clearly harms readability.

## API documentation

Use **SpringDoc OpenAPI Starter WebMVC** for API documentation.

Every endpoint must be documented in English.

When a request or response has fields:

- describe each field
- provide meaningful examples
- keep descriptions clear and implementation-neutral

Prefer documenting:

- request params
- request bodies
- response payloads
- error responses when relevant

## Serialization conventions

- Every field exposed by public API payloads must use `snake_case`
- Internal objects should use `camelCase`

Do not leak internal naming conventions to external contracts.

## Backend implementation rules

- Follow the existing layer responsibilities strictly
- Do not move business logic into controllers
- Prefer minimal service changes
- Avoid adding dependencies unless necessary
- Add or update automated tests for every behavior change
- If persistence changes are required, keep them explicit and easy to review

## Validation commands

Before finishing backend work, run the relevant backend tests and report what was executed.

## Common commands

- Run tests: `./mvnw test`
- Run a single test: `./mvnw -Dtest=ClassNameTest test`
- Build: `./mvnw clean verify`
