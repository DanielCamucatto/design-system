/**
 * Generates the primitive color scales in OKLCH, where equal steps in lightness look equal
 * to the eye, and writes them as W3C design tokens (src/primitives/color.json).
 *
 * Run with `pnpm palette` after changing a hue or a step. The output is committed, so the
 * build never depends on this script.
 */
import { writeFileSync } from 'node:fs';
import { clampChroma, formatHex } from 'culori';

/** Lightness per step, from near white (50) to near black (950). */
const STEPS: Record<string, number> = {
  50: 0.98,
  100: 0.955,
  200: 0.91,
  300: 0.84,
  400: 0.74,
  500: 0.64,
  600: 0.55,
  700: 0.47,
  800: 0.39,
  900: 0.31,
  950: 0.22,
};

/** Hue and peak chroma per scale. Chroma tapers towards the ends, where colors would clip. */
const SCALES: Record<string, { hue: number; chroma: number }> = {
  neutral: { hue: 260, chroma: 0.012 },
  brand: { hue: 268, chroma: 0.19 },
  red: { hue: 25, chroma: 0.2 },
  green: { hue: 150, chroma: 0.15 },
  amber: { hue: 70, chroma: 0.16 },
};

function chromaAt(lightness: number, peak: number): number {
  // A smooth bump peaking around L = 0.6.
  return peak * Math.max(0.15, 1 - ((lightness - 0.6) / 0.45) ** 2);
}

const tokens: Record<string, Record<string, { $type: 'color'; $value: string }>> = {};
for (const [name, { hue, chroma }] of Object.entries(SCALES)) {
  tokens[name] = {};
  for (const [step, l] of Object.entries(STEPS)) {
    const color = clampChroma({ mode: 'oklch', l, c: chromaAt(l, chroma), h: hue }, 'oklch');
    tokens[name][step] = { $type: 'color', $value: formatHex(color) };
  }
}
tokens.white = { $type: 'color', $value: '#ffffff' } as never;
tokens.black = { $type: 'color', $value: '#000000' } as never;

const out = new URL('../src/primitives/color.json', import.meta.url);
writeFileSync(out, `${JSON.stringify({ color: tokens }, null, 2)}\n`);
console.log(`wrote ${Object.keys(SCALES).length} scales to ${out.pathname}`);
