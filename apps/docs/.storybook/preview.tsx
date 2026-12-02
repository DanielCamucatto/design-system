import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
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
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as string;
      useEffect(() => {
        document.documentElement.dataset.theme = theme;
      }, [theme]);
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
