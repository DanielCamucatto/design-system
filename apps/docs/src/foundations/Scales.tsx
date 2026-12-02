import { cssVar, resolved } from './tokens';

export function TypeScale() {
  const sizes = Object.entries(resolved('light', 'font')).filter(([path]) => path.startsWith('size.'));
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {sizes.map(([path, value]) => (
        <div key={path} style={{ display: 'grid', gridTemplateColumns: '300px 1fr', alignItems: 'baseline' }}>
          <code style={{ fontSize: 12 }}>
            {cssVar(`font.${path}`)} · {value}
          </code>
          <span style={{ fontSize: cssVar(`font.${path}`), lineHeight: 1.3 }}>Every message delivered, none lost</span>
        </div>
      ))}
    </div>
  );
}

export function SpacingScale() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {Object.entries(resolved('light', 'space')).map(([step, value]) => (
        <div key={step} style={{ display: 'grid', gridTemplateColumns: '300px 1fr', alignItems: 'center' }}>
          <code style={{ fontSize: 12 }}>
            {cssVar(`space.${step}`)} · {value}
          </code>
          <span
            style={{
              height: 12,
              width: cssVar(`space.${step}`),
              background: 'var(--ds-color-accent-default)',
              borderRadius: 2,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function RadiusAndShadow() {
  const box = {
    width: 120,
    height: 80,
    background: 'var(--ds-color-bg-surface)',
    border: '1px solid var(--ds-color-border-default)',
  };
  return (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {Object.keys(resolved('light', 'radius')).map((name) => (
          <figure key={name} style={{ margin: 0 }}>
            <div style={{ ...box, borderRadius: cssVar(`radius.${name}`) }} />
            <figcaption>
              <code style={{ fontSize: 12 }}>radius.{name}</code>
            </figcaption>
          </figure>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {Object.keys(resolved('light', 'shadow')).map((name) => (
          <figure key={name} style={{ margin: 0 }}>
            <div style={{ ...box, borderRadius: 10, boxShadow: cssVar(`shadow.${name}`) }} />
            <figcaption>
              <code style={{ fontSize: 12 }}>shadow.{name}</code>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
