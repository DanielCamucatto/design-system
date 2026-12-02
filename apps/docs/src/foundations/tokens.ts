import { themes, vars } from '@danielcamucatto/tokens';
import { wcagContrast } from 'culori';

export type Theme = 'light' | 'dark';
type Tree = { [key: string]: Tree | string | number | unknown[] | object };

/** Flattens a token tree into [path, value] pairs, e.g. ['bg.canvas', '#ffffff']. */
export function flatten(tree: Tree, prefix = ''): [string, string][] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'object' && value !== null && !Array.isArray(value)
      ? flatten(value as Tree, path)
      : [[path, String(value)]];
  });
}

export function resolved(theme: Theme, group: string): Record<string, string> {
  return Object.fromEntries(flatten((themes[theme] as Tree)[group] as Tree));
}

export function cssVar(path: string): string {
  return `var(--ds-${path.replaceAll('.', '-')})`;
}

export function contrast(a: string, b: string): number {
  return Math.round(wcagContrast(a, b) * 100) / 100;
}

export { themes, vars };
