# @danielcamucatto/react

Accessible React components built on native elements: Button, IconButton, TextField, Select, Checkbox, RadioGroup, Switch, Dialog (native `<dialog>`), Tabs, Tooltip (Popover API) and Toast.

**Docs and live examples:** https://danielcamucatto.github.io/design-system

```bash
npm install @danielcamucatto/react @danielcamucatto/tokens
```

```tsx
import '@danielcamucatto/tokens/tokens.css';
import '@danielcamucatto/react/styles.css';
import { Button, Dialog, ToastProvider, useToast } from '@danielcamucatto/react';
```

- React 19. ESM only, with TypeScript types and one CSS file. The bundle is marked `'use client'` for React Server Components.
- Every component is tested in a real browser with axe and keyboard-only interaction, in light and dark themes, and screenshotted in Chromium, Firefox and WebKit.
- Styles read only `--ds-*` CSS variables from `@danielcamucatto/tokens`, so theming is a matter of tokens, not overrides.

Source, decisions and tests: https://github.com/DanielCamucatto/design-system

MIT
