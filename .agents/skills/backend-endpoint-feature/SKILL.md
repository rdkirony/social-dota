---
name: backend-endpoint-feature
description: Use when creating or changing backend API endpoints in /api. Applies the backend project rules: package by layer, Spring Boot 4 compatible choices, OpenAPI documentation in English, snake_case API fields, and test-first implementation.
---

# Backend endpoint feature

## When to use

Use this skill when:

- creating a new REST endpoint
- changing request or response contracts
- adding filters, pagination, sorting, or validation to an endpoint
- documenting an endpoint in OpenAPI

Do not use this skill for:

- internal-only service refactors with no API contract impact
- database-only maintenance with no endpoint changes

## Goal

Implement backend endpoint changes consistently with the repository conventions.

## Required repository rules

- Work only under `/api`.
- Follow Package by Layer.
- Use Spring Boot 4 compatible libraries and APIs.
- Exposed API fields must use `snake_case`.
- Internal objects should remain `camelCase`.
- OpenAPI documentation must be written in English.
- Every behavior change must be covered by automated tests.

## Workflow

1. Locate the affected backend layers.
   - Identify controller, service, repository, dto/record, and exception handling involved.

2. Read the current API behavior.
   - Inspect the endpoint and existing tests.
   - Identify whether the change affects contract, validation, persistence, or documentation.

3. Run relevant backend tests first.
   - Execute the relevant backend test subset before editing.

4. Add or update the test first.
   - Write the test describing the requested behavior.
   - Keep the test focused on public behavior.

5. Implement the endpoint change.
   - Keep controllers thin.
   - Keep business logic outside controllers.
   - Preserve clear layer responsibility.

6. Update contract and serialization details.
   - Ensure public API payload fields are `snake_case`.
   - Do not leak internal naming conventions into external responses.

7. Update API documentation.
   - Add or adjust OpenAPI annotations in English.
   - Document request parameters, payload fields, examples, and important responses.

8. Validate.
   - Rerun relevant backend tests.
   - Report what changed and what was validated.

## Guardrails

- Do not move business logic into controllers.
- Do not introduce new dependencies unless necessary.
- Do not change unrelated endpoint contracts.
- Do not leave endpoint documentation incomplete.
