# ADR 0002: Own components, built on platform primitives

- Status: accepted
- Date: 2026-12-02

## Context

The library needs accessible form controls and overlays (dialog, tooltip, tabs, toast). Accessibility is where most component libraries fail, and it is also what this repository has to demonstrate.

## Options

| Option                                                                                        | Accessibility                                     | Bundle and dependencies    | What it shows                 |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------- | -------------------------- | ----------------------------- |
| Styled kit (MUI, Chakra)                                                                      | good                                              | large, opinionated styling | theming someone else's system |
| Headless primitives (Radix, React Aria)                                                       | excellent                                         | medium                     | composition and styling       |
| **Own components on native elements** (`<dialog>`, Popover API, `<select>`, `:focus-visible`) | good when tested; the browser does the hard parts | none                       | the ARIA patterns themselves  |

## Decision

Build the components in-house on top of native elements. The browser already provides focus trapping and `Esc` for a modal `<dialog>`, light dismiss and top-layer stacking for popovers, and full keyboard and screen reader support for `<select>`. The library adds styling, consistent APIs and the patterns the platform lacks (tabs, toast queue).

## Consequences

- Every component is tested in a real browser with axe and keyboard-only interaction; without those tests this decision would not be safe.
- Native elements limit some designs (a fully custom select menu). When a pattern needs more than the platform offers, the next step is React Aria for that component, recorded in a new ADR.
- Browser support follows the platform features used: `<dialog>` and the Popover API are available in all current evergreen browsers.
