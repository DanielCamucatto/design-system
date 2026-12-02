import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

/**
 * Every story is a test, run in a real Chromium: it renders, runs its `play` function
 * (keyboard and pointer interactions) and is checked with axe. The suite runs twice,
 * once per theme, because contrast and focus rings differ between them.
 */
const project = (theme: 'light' | 'dark') => ({
  extends: true as const,
  plugins: [storybookTest({ configDir: '.storybook', tags: { exclude: ['no-test'] } })],
  define: { 'import.meta.env.VITE_TEST_THEME': JSON.stringify(theme) },
  test: {
    name: theme,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' as const }],
    },
  },
});

export default defineConfig({ test: { projects: [project('light'), project('dark')] } });
