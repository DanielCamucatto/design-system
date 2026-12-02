import { wcagContrast } from 'culori';
import { describe, expect, it } from 'vitest';
import { themes } from '../dist/index.js';

/**
 * Every text/background pair the components use must pass WCAG 2.2 AA in both themes:
 * 4.5:1 for text (1.4.3), 3:1 for focus rings and control borders (1.4.11).
 * Disabled text is exempt by the standard and is not listed.
 */
const TEXT_ON: [text: string, backgrounds: string[]][] = [
  ['text.primary', ['bg.canvas', 'bg.surface', 'bg.subtle', 'bg.muted']],
  ['text.secondary', ['bg.canvas', 'bg.surface', 'bg.subtle']],
  ['text.accent', ['bg.canvas', 'bg.surface', 'accent.subtle']],
  ['text.danger', ['bg.canvas', 'bg.surface', 'danger.subtle']],
  ['text.success', ['bg.canvas', 'bg.surface', 'success.subtle']],
  ['text.warning', ['bg.canvas', 'bg.surface', 'warning.subtle']],
  [
    'text.on-accent',
    ['accent.default', 'accent.hover', 'accent.active', 'danger.default', 'danger.hover', 'success.default'],
  ],
  ['text.inverse', ['bg.inverse']],
];
const NON_TEXT_ON: [part: string, backgrounds: string[]][] = [
  ['border.focus', ['bg.canvas', 'bg.surface']],
  ['border.strong', ['bg.canvas', 'bg.surface']],
];

function color(theme: 'light' | 'dark', path: string): string {
  const value = path
    .split('.')
    .reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], themes[theme].color);
  if (typeof value !== 'string') throw new Error(`color.${path} is not defined in the ${theme} theme`);
  return value;
}

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  const textCases = TEXT_ON.flatMap(([fg, bgs]) => bgs.map((bg) => [fg, bg] as const));
  it.each(textCases)('%s on %s reaches 4.5:1', (fg, bg) => {
    expect(wcagContrast(color(theme, fg), color(theme, bg))).toBeGreaterThanOrEqual(4.5);
  });

  const nonTextCases = NON_TEXT_ON.flatMap(([fg, bgs]) => bgs.map((bg) => [fg, bg] as const));
  it.each(nonTextCases)('%s on %s reaches 3:1', (fg, bg) => {
    expect(wcagContrast(color(theme, fg), color(theme, bg))).toBeGreaterThanOrEqual(3);
  });
});
