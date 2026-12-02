# ADR 0003: CSS Modules on top of CSS variables

- Status: accepted
- Date: 2026-12-02

## Context

Components need scoped styles that read the tokens, switch themes without re-rendering, and ship as plain CSS that any React app can load, including server-rendered ones.

## Options

| Option                                            | Runtime cost              | Works with React Server Components | Theme switch  | Consumer setup                             |
| ------------------------------------------------- | ------------------------- | ---------------------------------- | ------------- | ------------------------------------------ |
| CSS-in-JS at runtime (styled-components, Emotion) | style injection on render | no                                 | re-render     | none                                       |
| Tailwind utilities                                | none                      | yes                                | CSS variables | consumer must run Tailwind with our config |
| vanilla-extract                                   | none                      | yes                                | CSS variables | build plugin                               |
| **CSS Modules + CSS variables**                   | none                      | yes                                | CSS variables | import one CSS file                        |

## Decision

CSS Modules for component styles, reading only `--ds-*` variables. The library ships one CSS file next to its JavaScript.

## Consequences

- Changing theme is a single attribute change on `<html>`; no component re-renders.
- Consumers need no build plugin: `import '@danielcamucatto/react/styles.css'`.
- Style overrides go through tokens or `className`, never through deep selectors into component internals.
