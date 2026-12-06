import { useId } from 'react';
import type { PaletteColor } from '../types/analysis.types';

interface PalettePreviewProps {
  palette: PaletteColor[];
}

function formatRole(role: PaletteColor['role']): string {
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export function PalettePreview({ palette }: PalettePreviewProps) {
  const headingId = useId();

  return (
    <section className="result-section" aria-labelledby={headingId}>
      <h2 id={headingId}>Palette</h2>
      {palette.length === 0 ? (
        <p className="empty-note">No colors were found on this page.</p>
      ) : (
        <ul className="swatches" aria-labelledby={headingId}>
          {palette.map((color) => (
            <li className="swatch" key={color.variable}>
              <div className="swatch-color" style={{ backgroundColor: color.hex }} />
              <div className="swatch-label">
                <span className="swatch-role">{formatRole(color.role)}</span>
                <code className="swatch-hex">{color.hex}</code>
                <code className="swatch-variable">{color.variable}</code>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
