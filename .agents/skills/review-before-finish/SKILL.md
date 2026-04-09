---
name: review-before-finish
description: Use before considering a task complete. Reviews whether the change respected the repository rules, validates tests and i18n impact, and prepares a concise final summary of what changed and what was verified.
---

# Review before finish

## When to use

Use this skill:

- before marking a task as complete
- after implementation and validation
- before presenting the final summary to the user

## Goal

Perform a final consistency review against repository rules.

## Review checklist

1. Scope review
   - Confirm the change stayed within the requested scope.
   - Confirm unrelated files were not changed without reason.

2. Test review
   - Confirm tests were added or updated when behavior changed.
   - Confirm relevant tests were run.
   - Confirm failures, if any, are clearly reported.

3. Backend review
   - If `/api` changed:
     - confirm layer responsibilities remain clear
     - confirm public API fields remain `snake_case`
     - confirm endpoint documentation is present and in English when needed

4. Frontend review
   - If `/front` changed:
     - confirm visible text is translatable
     - confirm `en` and `pt-BR` entries were added when needed
     - confirm dark mode support exists for new screens or major UI changes

5. Ambiguity review
   - Confirm no ambiguous business rule was silently changed.

6. Final response format
   - Summarize:
     - scope affected
     - files changed
     - tests added or updated
     - validations executed
     - assumptions, risks, or follow-ups

## Guardrails

- Do not declare completion if validation was skipped.
- Do not omit known limitations.
- Do not hide pre-existing failures that affect confidence.
