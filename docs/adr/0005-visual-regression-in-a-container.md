# ADR 0005: Visual regression with Playwright screenshots, in a pinned container

- Status: accepted
- Date: 2026-12-02

## Context

Story tests (ADR 0004) check behavior and accessibility, not looks. A misplaced icon, a broken border or a theme regression passes them. The first run of the screenshots proved it: the indeterminate checkbox had rendered without its dash, in every browser, since phase 2; axe only checks that the state is announced as "mixed".

Screenshots are only useful if they are identical between runs. Fonts, antialiasing and browser builds differ between a laptop and CI, which is what makes most visual test setups flaky.

## Options

| Option                                                             | Cost                                        | Browsers                  | Where baselines live                              |
| ------------------------------------------------------------------ | ------------------------------------------- | ------------------------- | ------------------------------------------------- |
| Hosted service (Chromatic, Percy)                                  | paid beyond the free tier; external account | several                   | the service                                       |
| Vitest browser `toMatchScreenshot`                                 | free                                        | Chromium in our setup     | repository, but rendered by the host machine      |
| **Playwright `toHaveScreenshot` in the official Playwright image** | free, about a minute in CI                  | Chromium, Firefox, WebKit | repository, rendered by the same image everywhere |

## Decision

Playwright screenshots every story that has no play function (play functions change the page over time; each component has a static "states" story instead), in Chromium, Firefox and WebKit with the light theme and in Chromium with the dark theme. Tests and baseline updates run in `mcr.microsoft.com/playwright` at the same version as the `@playwright/test` dependency, locally through Docker and in CI as the job container. The pixel tolerance is zero: renders are identical between runs, and any looser threshold hides small marks like the checkbox dash (12 pixels).

## Consequences

- Changing a component's look means running `pnpm --filter docs visual:update` and committing the new images, which shows the visual change in the pull request diff.
- Upgrading Playwright means updating the image tag in two places and regenerating the baselines.
- Tooltip and the interactive states (hover, focus) are not screenshotted yet; they need stories that open them on render.
