import type { Preview } from '@storybook/react-vite';
import '@danielcamucatto/tokens/tokens.css';
import './preview.css';

// Docs pages render outside story decorators: pin them to light so the OS setting cannot flip them.
document.documentElement.dataset.theme = 'light';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  // Tests run once per theme (see vitest.config.ts); the toolbar starts on light.
  initialGlobals: { theme: import.meta.env.VITE_TEST_THEME ?? 'light' },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as string;
      // Set during render, not in an effect, so axe and screenshots never see the wrong theme.
      document.documentElement.dataset.theme = theme;
      return <Story />;
    },
  ],
  parameters: {
    // Every story is checked with axe; a violation fails the test run, not just the panel.
    a11y: { test: 'error' },
    controls: { matchers: { color: /(background|color)$/i } },
  },
};

export default preview;
