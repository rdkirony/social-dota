---
name: frontend-screen-i18n
description: Use when creating or changing screens or user-facing flows in /front. Applies the frontend project rules: Angular 21, Tailwind, dark mode support, ngx-translate, and translation coverage for English and Portuguese (Brazil).
---

# Frontend screen i18n

## When to use

Use this skill when:

- creating a new screen
- updating user-facing text
- adding forms, messages, validations, or visible errors
- changing UI flows in `/front`

Do not use this skill for:

- purely internal TypeScript cleanup
- build configuration changes with no UI impact

## Goal

Ensure frontend changes are consistent, translatable, and theme-ready.

## Required repository rules

- Work only under `/front`.
- Use Angular 21 and Tailwind.
- New screens and major components must support dark mode.
- User-facing text must use translation entries.
- Support both:
  - `en`
  - `pt-BR`

## Workflow

1. Identify the affected UI scope.
   - Determine which screens, components, services, and translation files are affected.

2. Read the current UI behavior.
   - Inspect templates, components, existing translation keys, and related tests if present.

3. Run relevant frontend tests first.
   - Execute the relevant frontend test subset before editing.

4. Add or update the test first when behavior changes.
   - Prefer tests that validate visible behavior, rendering, interaction, or state changes.

5. Implement the UI change.
   - Reuse existing patterns where possible.
   - Keep styling aligned with existing Tailwind conventions.

6. Add translation coverage.
   - Add or update entries for `en` and `pt-BR`.
   - Do not hardcode visible text in templates or components when it should be translated.

7. Validate responsive behavior.
   - Ensure the screen or component works well on mobile, tablet, and desktop sizes.
   - Prefer existing responsive layout patterns and Tailwind utilities.

8. Validate visible errors.
   - Ensure user-visible error states can be rendered in both supported languages.
   - Prefer stable keys or mapped backend error codes instead of exposing raw exception text.

9. Validate final result.
   - Rerun relevant frontend tests.
   - Summarize files changed, keys added, and checks performed.

## Guardrails

- Do not hardcode visible text.
- Do not create a screen without dark mode support.
- Do not expose raw backend exception messages directly to users.
- Do not introduce a new UI pattern if the repository already has one for the same use case.
- Do not create or modify UI considering only desktop usage.
- Do not introduce layout changes that break usability on smaller screens.
