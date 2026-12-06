import { useId } from 'react';
import type { Typography } from '../types/analysis.types';

interface TypographyPreviewProps {
  typography: Typography;
}

const SAMPLE_TEXT = 'Sphinx of black quartz, judge my vow';

function quoteFamily(family: string): string {
  return `"${family.replace(/["\\]/g, '\\$&')}"`;
}

export function TypographyPreview({ typography }: TypographyPreviewProps) {
  const headingId = useId();
  const { families, sizes, weights } = typography;

  return (
    <section className="result-section" aria-labelledby={headingId}>
      <h2 id={headingId}>Typography</h2>

      <h3>Families</h3>
      {families.length === 0 ? (
        <p className="empty-note">No font families were found.</p>
      ) : (
        <ul className="type-families">
          {families.map((family) => (
            <li key={family}>
              <span
                className="family-sample"
                data-testid={`family-sample-${family}`}
                style={{ fontFamily: quoteFamily(family) }}
                aria-hidden="true"
              >
                Aa
              </span>
              <span className="family-name">{family}</span>
            </li>
          ))}
        </ul>
      )}

      <h3>Sizes</h3>
      {sizes.length === 0 ? (
        <p className="empty-note">No font sizes were found.</p>
      ) : (
        <ul className="type-sizes">
          {sizes.map((size) => (
            <li key={size}>
              <code className="type-meta">{size}</code>
              <span
                className="size-sample"
                data-testid={`size-sample-${size}`}
                style={{ fontSize: size }}
              >
                {SAMPLE_TEXT}
              </span>
            </li>
          ))}
        </ul>
      )}

      <h3>Weights</h3>
      {weights.length === 0 ? (
        <p className="empty-note">No font weights were found.</p>
      ) : (
        <ul className="type-weights">
          {weights.map((weight) => (
            <li key={weight}>
              <span
                className="weight-sample"
                data-testid={`weight-sample-${weight}`}
                style={{ fontWeight: weight }}
                aria-hidden="true"
              >
                Ag
              </span>
              <code className="type-meta">{weight}</code>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
