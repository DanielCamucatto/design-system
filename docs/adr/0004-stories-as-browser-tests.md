# ADR 0004: Every story is a browser test, in both themes

- Status: accepted
- Date: 2026-12-02

## Context

ADR 0002 makes accessibility depend on tests: components are thin layers over native elements, so a broken focus ring, a missing label link or a contrast regression must be caught automatically. Those failures only show up with real CSS, real focus and real layout.

## Options

| Option                                                                          | Real browser                          | Effort per component        | Catches                                                        |
| ------------------------------------------------------------------------------- | ------------------------------------- | --------------------------- | -------------------------------------------------------------- |
| Testing Library in jsdom                                                        | no (no layout, no CSS, partial focus) | separate test file          | logic, ARIA attributes                                         |
| Playwright end-to-end tests against Storybook                                   | yes                                   | separate test file, slower  | everything, but duplicates the stories                         |
| **Storybook stories run by Vitest in browser mode** (`@storybook/addon-vitest`) | yes, Chromium via Playwright          | the story's `play` function | rendering, keyboard, focus, axe rules including color contrast |

## Decision

Stories are the tests. Each story renders in a headless Chromium, runs its `play` function (keyboard and pointer interaction with `storybook/test`) and is checked with axe; `a11y: { test: 'error' }` makes any violation fail the run. The whole suite runs twice, once per theme, through two Vitest projects that set the initial theme.

## Consequences

- Documentation and tests cannot drift: the example a reader sees is the one the CI exercised.
- Contrast is checked twice: on the token pairs (unit test) and on the rendered components (axe), which catches cases such as a story canvas that does not follow the theme.
- axe finds roughly a third of WCAG issues. Screen reader behavior still needs manual checks, recorded per component in its docs.
- CI downloads Chromium on each run (about a minute).
