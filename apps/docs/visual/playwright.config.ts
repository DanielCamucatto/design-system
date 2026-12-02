import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression: every story without a play function, screenshotted in Chromium, Firefox
 * and WebKit (light theme) and in Chromium (dark theme). Run inside the official Playwright
 * image (see package.json scripts) so fonts and rendering match between machines and CI.
 */
export default defineConfig({
  testDir: '.',
  snapshotPathTemplate: '{testDir}/snapshots/{projectName}/{arg}{ext}',
  fullyParallel: true,
  workers: 4,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never', outputFolder: 'report' }]] : 'list',
  outputDir: 'results',
  expect: { toHaveScreenshot: { maxDiffPixels: 0, animations: 'disabled', caret: 'hide' } },
  use: { baseURL: 'http://127.0.0.1:6108', viewport: { width: 720, height: 480 } },
  webServer: { command: 'node serve.mjs', url: 'http://127.0.0.1:6108/index.json', reuseExistingServer: true },
  projects: [
    { name: 'chromium-light', use: { ...devices['Desktop Chrome'], viewport: { width: 720, height: 480 } } },
    {
      name: 'chromium-dark',
      use: { ...devices['Desktop Chrome'], viewport: { width: 720, height: 480 } },
      metadata: { theme: 'dark' },
    },
    { name: 'firefox-light', use: { ...devices['Desktop Firefox'], viewport: { width: 720, height: 480 } } },
    { name: 'webkit-light', use: { ...devices['Desktop Safari'], viewport: { width: 720, height: 480 } } },
  ],
});
