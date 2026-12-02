# ADR 0001: Design tokens in three layers, W3C format, built by Style Dictionary

- Status: accepted
- Date: 2026-12-02

## Context

Every visual decision (color, spacing, type, radius, motion) must live in one place, support a light and a dark theme, and be usable from CSS, TypeScript and documentation. Design tools increasingly read and write tokens, so the source format matters as much as the output.

## Options

| Option                                        | Single source | Themes                   | Interoperable source              | Cost                        |
| --------------------------------------------- | ------------- | ------------------------ | --------------------------------- | --------------------------- |
| Hand-written CSS custom properties            | yes           | by hand, duplicated      | no                                | none                        |
| Tailwind theme config                         | yes           | via plugins              | Tailwind only                     | ties components to Tailwind |
| **W3C Design Tokens JSON + Style Dictionary** | yes           | per-theme semantic files | yes (Figma Tokens Studio, others) | one build step              |

## Decision

Tokens are written in the W3C Design Tokens format and compiled by Style Dictionary 5 into CSS variables and TypeScript. They are split into three layers:

1. **Primitives**: what exists (palette, spacing scale, font sizes). The palette is generated in OKLCH by a committed script, so the steps are perceptually even.
2. **Semantic**: what a value is for (`color.text.primary`, `color.border.focus`). Each theme is one semantic file; primitives and component tokens are shared.
3. **Component**: decisions shared across components (control heights, focus ring).

Semantic variables reference primitives with `var()`, so the dark theme redefines only the semantic layer. Without `data-theme`, the theme follows `prefers-color-scheme`.

## Consequences

- Components may use only semantic and component tokens. A theme change never touches component code.
- Contrast is a property of the tokens, so it is tested there: every text/background pair the components use must pass WCAG AA in both themes, or the build fails.
- Font sizes are in `rem` so text follows the reader's browser setting; spacing stays in `px` on a 4 px grid.
