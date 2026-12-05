# design-system

A design system in **React + TypeScript**: W3C design tokens with light and dark themes, eleven accessible components built on native elements, and documentation that is also the test suite.

**Docs and live examples:** https://danielcamucatto.github.io/design-system

| Light                                                            | Dark, with a dialog open                                                                          |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ![Example app in the light theme](docs/images/example-light.png) | ![Example app in the dark theme with the delete dialog open](docs/images/example-dark-dialog.png) |

<sub>The [example app](apps/example), built from the packed npm tarballs in CI.</sub>

## What it proves

Each claim below is checked on every push by [CI](.github/workflows/ci.yml):

- **Every text and background pair passes WCAG AA, in both themes.** 60 contrast checks on the tokens, and axe on every rendered component.
- **Every component works with the keyboard alone.** Each story runs in a real Chromium with a play function that tabs, types and presses keys, then axe checks it: 82 browser tests across both themes.
- **Nothing changes look by accident.** 52 screenshots in Chromium, Firefox and WebKit, compared pixel for pixel inside a pinned Playwright container.
- **The package works as published.** The tarballs are packed as `pnpm publish` would, checked with [publint](https://publint.dev) and [are-the-types-wrong](https://arethetypeswrong.github.io), then installed into a clean copy of the example app, which must typecheck (without `skipLibCheck`) and build.

## Packages

| Package                                      | What it is                                                                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@danielcamucatto/tokens`](packages/tokens) | Primitive, semantic and component tokens in the W3C format, compiled by Style Dictionary into CSS variables (light and dark) and typed TypeScript  |
| [`@danielcamucatto/react`](packages/react)   | Button, IconButton, TextField, Select, Checkbox, RadioGroup, Switch, Dialog, Tabs, Tooltip, Toast. ESM, types, one CSS file, marked `'use client'` |

```bash
npm install @danielcamucatto/react @danielcamucatto/tokens
```

```tsx
import '@danielcamucatto/tokens/tokens.css';
import '@danielcamucatto/react/styles.css';
import { Button, TextField } from '@danielcamucatto/react';

export function Subscribe() {
  return (
    <form>
      <TextField name="email" type="email" label="E-mail" hint="We send the report here." required />
      <Button type="submit" variant="primary">
        Send
      </Button>
    </form>
  );
}
```

The theme follows the operating system; force one with `<html data-theme="dark">` or `data-theme="light"`. Tokens are also available in CSS (`var(--ds-color-text-primary)`) and TypeScript (`vars.color.text.primary`).

## Decisions

Each one compares the options before choosing, in [`docs/adr`](docs/adr):

1. [Tokens in three layers, W3C format, built by Style Dictionary](docs/adr/0001-design-tokens.md)
2. [Own components, built on platform primitives](docs/adr/0002-build-components-on-the-platform.md) (`<dialog>`, Popover API, native form controls)
3. [CSS Modules on top of CSS variables](docs/adr/0003-css-modules-over-css-variables.md)
4. [Every story is a browser test, in both themes](docs/adr/0004-stories-as-browser-tests.md)
5. [Visual regression with Playwright, in a pinned container](docs/adr/0005-visual-regression-in-a-container.md)

## Repository

```
packages/tokens    W3C token sources, Style Dictionary build, contrast test
packages/react     components (CSS Modules), Vite library build
apps/docs          Storybook: docs, story tests (Vitest browser mode), visual regression (Playwright)
apps/example       a small app that consumes the built packages
docs/adr           architecture decision records
```

## Develop

Requirements: Node 22+, pnpm 11, and Docker for the visual tests. The story tests need Chromium once: `pnpm --filter docs exec playwright install chromium`.

```bash
pnpm install
pnpm build                         # tokens, react, Storybook and the example app
pnpm --filter docs dev             # Storybook on http://localhost:6106
pnpm test                          # contrast checks + every story in Chromium (axe and keyboard), both themes
pnpm --filter docs visual          # screenshots in Chromium, Firefox and WebKit (after pnpm build)
pnpm --filter docs visual:update   # accept a visual change: regenerate the baselines
pnpm check:package                 # pack, lint the packages, build the example from the tarballs
pnpm changeset                     # describe a change for the changelog
```

Releases go through [Changesets](.changeset/README.md): pending changesets on `main` open a release pull request, and merging it publishes to npm with provenance.

The 2023 Angular + SCSS version is kept in the [`v0-angular-2023`](https://github.com/DanielCamucatto/design-system/tree/v0-angular-2023) tag.

## Author

Built by [Daniel Camuçatto](https://danielcamucatto.dev.br/?utm_source=github&utm_medium=readme&utm_campaign=design-system), who writes about software engineering and security with AI agents at [danielcamucatto.dev.br/artigos](https://danielcamucatto.dev.br/artigos/?utm_source=github&utm_medium=readme&utm_campaign=design-system) (pt-BR).

## License

MIT
