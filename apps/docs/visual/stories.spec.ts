import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

type Entry = { id: string; type: 'story' | 'docs'; tags?: string[] };
const index = JSON.parse(readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8')) as {
  entries: Record<string, Entry>;
};

// Stories with a play function change state over time; their static siblings are screenshotted instead.
const stories = Object.values(index.entries).filter((e) => e.type === 'story' && !e.tags?.includes('play-fn'));

for (const { id } of stories) {
  test(id, async ({ page }, info) => {
    const theme = (info.project.metadata.theme as string | undefined) ?? 'light';
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
    await page.locator('#storybook-root > *, dialog[open]').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${id}.png`);
  });
}
