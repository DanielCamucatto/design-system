import { contrast, cssVar, resolved, type Theme } from './tokens';

/** The background each foreground is used on; most sit on the canvas. */
function backdropOf(path: string): string | undefined {
  if (path === 'text.inverse') return 'bg.inverse';
  if (path === 'text.on-accent') return 'accent.default';
  // border.default draws decorative dividers, which WCAG 1.4.11 does not cover.
  if (path === 'border.default') return undefined;
  if (path.startsWith('text.') || path.startsWith('border.')) return 'bg.canvas';
  return undefined;
}

/**
 * Semantic colors: the names components use. Each row shows both themes and, for text and
 * borders, the WCAG contrast against the background it is used on (AA = 4.5 for text, 3 for borders).
 */
export function SemanticColors() {
  const light = resolved('light', 'color');
  const dark = resolved('dark', 'color');
  const semantic = Object.keys(light).filter(
    (path) => !/^(neutral|brand|red|green|amber)\.|^(white|black)$/.test(path),
  );

  const cell = (theme: Theme, path: string) => {
    const values = theme === 'light' ? light : dark;
    const value = values[path]!;
    const group = path.split('.')[0]!;
    const backdrop = backdropOf(path);
    const ratio = backdrop ? contrast(value, values[backdrop]!) : undefined;
    const min = group === 'text' ? 4.5 : 3;
    return (
      <td style={{ padding: 8 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            aria-hidden
            style={{ width: 24, height: 24, borderRadius: 4, background: value, border: '1px solid #8884' }}
          />
          <code>{value}</code>
          {ratio !== undefined && path !== 'text.disabled' && (
            <span title={`Contrast against ${backdrop}`} style={{ fontSize: 12 }}>
              {ratio}:1 on {backdrop} {ratio >= min ? '· AA' : '· below AA'}
            </span>
          )}
        </span>
      </td>
    );
  };

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14 }}>
      <thead>
        <tr style={{ textAlign: 'left' }}>
          <th style={{ padding: 8 }}>Token</th>
          <th style={{ padding: 8 }}>Light</th>
          <th style={{ padding: 8 }}>Dark</th>
        </tr>
      </thead>
      <tbody>
        {semantic.map((path) => (
          <tr key={path} style={{ borderTop: '1px solid var(--ds-color-border-default)' }}>
            <td style={{ padding: 8 }}>
              <code>{cssVar(`color.${path}`)}</code>
            </td>
            {cell('light', path)}
            {cell('dark', path)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
