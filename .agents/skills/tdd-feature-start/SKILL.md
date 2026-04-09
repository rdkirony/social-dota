---
name: tdd-feature-start
description: Use when implementing or changing behavior in this repository. Enforces the project TDD workflow: inspect affected area, run relevant tests first, write or update a failing test, implement the minimum change, and rerun validation.
---

# TDD feature start

## When to use

Use this skill when:

- implementing a new feature
- fixing a bug
- changing behavior in `/api`
- changing behavior in `/front`
- changing behavior across both modules

Do not use this skill for:

- pure documentation updates
- dependency-only maintenance without behavior changes
- non-functional formatting-only edits

## Goal

Apply the repository TDD rule consistently.

## Inputs

Expected inputs:

- requested change
- affected scope (`/api`, `/front`, or both)
- acceptance criteria, if available

## Workflow

1. Identify the affected scope.
   - Determine whether the task impacts `/api`, `/front`, or both.
   - Locate the existing implementation and the most relevant test files first.

2. Understand current behavior.
   - Read the relevant code and tests before proposing edits.
   - Summarize the current behavior briefly.

3. Run relevant existing tests before editing.
   - Run only the relevant tests for the impacted area first.
   - If tests already fail, determine whether the failure is related to the request.

4. Stop on ambiguity.
   - If the request appears to change an existing business rule in a way that is not explicit, do not silently alter behavior.
   - Surface the ambiguity clearly.

5. Write the test first.
   - Create or update the smallest possible automated test that captures the requested behavior.
   - Prefer a failing test before implementation whenever possible.

6. Implement the minimum required change.
   - Change only the code necessary to satisfy the test.
   - Avoid unrelated refactors.

7. Validate after implementation.
   - Rerun the relevant tests.
   - If UI text or visible errors changed, ensure translation coverage exists for `en` and `pt-BR`.

8. Report completion.
   - Summarize:
     - scope affected
     - behavior changed
     - tests created or updated
     - tests executed
     - assumptions or risks

## Guardrails

- Do not implement behavior first and add tests later.
- Do not skip pre-change test execution.
- Do not change unrelated files without need.
- Do not silently change ambiguous business rules.
