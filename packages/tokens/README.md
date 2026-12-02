# @danielcamucatto/tokens

Design tokens in the W3C format, compiled to CSS variables with light and dark themes and to typed TypeScript.

```bash
npm install @danielcamucatto/tokens
```

```css
@import '@danielcamucatto/tokens/tokens.css';

.card {
  background: var(--ds-color-bg-surface);
  color: var(--ds-color-text-primary);
  padding: var(--ds-space-400);
  border-radius: var(--ds-radius-lg);
}
```

```ts
import { themes, vars } from '@danielcamucatto/tokens';

vars.color.text.primary; // 'var(--ds-color-text-primary)'
themes.dark.color.bg.canvas; // '#1a1b1c'
```

- Three layers: primitives (an OKLCH palette, spacing, type), semantic tokens per theme, and component tokens.
- The theme follows `prefers-color-scheme`; force one with `data-theme="light"` or `"dark"` on `<html>`.
- Every text and background pair used by the components passes WCAG AA in both themes, checked by a test.

Reference: https://danielcamucatto.github.io/design-system

MIT
