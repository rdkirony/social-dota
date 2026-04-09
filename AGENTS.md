# AGENTS.md

## Product context

This repository contains the Social Dota application.

Social Dota is a Dota 2 community platform where users can:

- create posts
- discuss topics
- read news
- follow live matches
- explore hero statistics and trends

## Repository layout

This is a monorepo:

- `/api` → backend
- `/front` → frontend

Always determine first whether the task affects:

- only `/api`
- only `/front`
- both

Do not modify unrelated areas.

## Global engineering rules

- We work with TDD.
- Always start by inspecting and running relevant existing tests before changing code.
- Never implement a new behavior before creating or updating the test that describes it.
- If the requested change appears to alter an existing business rule ambiguously, do not silently change behavior. Surface the ambiguity clearly.
- Prefer minimal and isolated changes.
- Do not refactor unrelated code unless explicitly requested.

## Internationalization rules

The application supports:

- English
- Portuguese (Brazil)

Any new user-facing text or visible error flow must support both languages.

## Completion rules

A task is only complete when:

- the expected behavior is covered by automated tests
- relevant tests pass
- translations were added if needed
- no unrelated behavior was changed
- the final summary includes:
  - files changed
  - tests added or updated
  - validations executed
  - assumptions or open questions

## Recommended reusable workflows

Use the appropriate skill when the task matches a repeatable workflow, especially for:

- TDD-first implementation
- backend endpoint creation
- frontend screen creation with i18n
- final validation and review
