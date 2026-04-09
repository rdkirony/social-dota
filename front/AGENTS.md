# AGENTS.md

## Frontend scope

This file applies to work under `/front`.

## Stack

- Angular 21
- Tailwind CSS

## UI rules

Primary project colors:

- red
- white

Every new screen or major component must support dark mode.

## Responsiveness rules

- Responsiveness is mandatory for all new screens, components, and layout changes.
- Every UI implementation must be designed to work well on mobile, tablet, and desktop devices.
- Any change to an existing screen must preserve or improve its responsive behavior.
- Do not assume the application will be used only on large screens.
- Prefer responsive Tailwind utilities by default.
- Ensure text, spacing, buttons, forms, and navigation remain usable on smaller devices.

## Internationalization

Use translation-based user-facing text.

Do not hardcode visible text in templates or components when it should be translated.

Supported languages:

- English
- Portuguese (Brazil)

For every new screen, form, validation text, and visible error state:

- add translation entries for `en`
- add translation entries for `pt-BR`

## Error handling

Frontend-visible errors must be representable in both supported languages.

Prefer stable translation keys or mapped backend error codes instead of exposing raw backend exception text directly to users.

## Frontend implementation rules

- Prefer reusable components over duplicated markup
- Keep styling consistent with existing Tailwind patterns
- Do not introduce a new UI pattern if the repository already has one for the same use case
- Ensure new UI supports both light and dark themes

## Validation commands

Before finishing frontend work, run the relevant frontend checks and report what was executed.

## Common commands

- Install: `npm install`
- Test: `npm test -- --watch=false`
- Lint: `npm run lint`
- Build: `npm run build`
