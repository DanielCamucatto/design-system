import { contrast, resolved } from './tokens';

const SCALES = ['neutral', 'brand', 'red', 'green', 'amber'];

/** Primitive scales. Components never use these directly; they go through semantic tokens. */
export function ColorPalette() {
  const colors = resolved('light', 'color');
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {SCALES.map((scale) => {
        const steps = Object.entries(colors).filter(([path]) => path.startsWith(`${scale}.`));
        return (
          <section key={scale} aria-label={`${scale} scale`}>
            <h3 style={{ margin: '0 0 8px', textTransform: 'capitalize' }}>{scale}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 4 }}>
              {steps.map(([path, hex]) => {
                const onWhite = contrast(hex, '#ffffff');
                const ink = onWhite >= 4.5 ? '#ffffff' : '#000000';
                return (
                  <div
                    key={path}
                    style={{ background: hex, color: ink, borderRadius: 6, padding: '28px 6px 6px', fontSize: 12 }}
                  >
                    <strong style={{ display: 'block' }}>{path.split('.')[1]}</strong>
                    <code style={{ fontSize: 11 }}>{hex}</code>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
