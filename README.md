# design-system

A design system in **React + TypeScript**: W3C design tokens with light and dark themes, accessible components built on native elements, and living documentation in Storybook.

> **Rebuild in progress.** Phase 1 (tokens, themes, documentation, CI) is done; components come next. The 2023 Angular + SCSS version is kept in the [`v0-angular-2023`](https://github.com/DanielCamucatto/design-system/tree/v0-angular-2023) tag.

**Docs:** https://danielcamucatto.github.io/design-system

## What is here

| Part                                 | What it does                                                                                         | Proof                                                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`packages/tokens`](packages/tokens) | Primitive, semantic and component tokens in the W3C format, compiled to CSS variables and TypeScript | [contrast test](packages/tokens/test/contrast.test.ts): every text/background pair passes WCAG AA in both themes |
| [`apps/docs`](apps/docs)             | Storybook with the token reference and, soon, every component                                        | deployed to GitHub Pages on every push to `main`                                                                 |

Decisions are recorded in [`docs/adr`](docs/adr): [tokens in three layers](docs/adr/0001-design-tokens.md), [components on platform primitives](docs/adr/0002-build-components-on-the-platform.md), [CSS Modules over CSS variables](docs/adr/0003-css-modules-over-css-variables.md).

## Use the tokens

```css
@import '@danielcamucatto/tokens/tokens.css';

.card {
  background: var(--ds-color-bg-surface);
  color: var(--ds-color-text-primary);
  padding: var(--ds-space-400);
  border-radius: var(--ds-radius-lg);
}
```

The theme follows the operating system. Force one with `<html data-theme="dark">` or `data-theme="light"`.

## Develop

Requirements: Node 22+ and pnpm 11.

```bash
pnpm install
pnpm build                    # tokens, then the Storybook static build
pnpm --filter docs dev        # Storybook on http://localhost:6106
pnpm test                     # contrast checks (component tests come with the components)
```

## License

MIT
