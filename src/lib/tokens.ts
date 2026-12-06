import type { Analysis } from '../types/analysis.types';

/**
 * Client-side mirror of the backend generator's serializers
 * (`style_cloner_back/src/generator/generator.service.ts`). The output must
 * stay byte-identical to the `tokens.css` / `tokens.json` in the downloaded
 * archive so the preview never shows something the ZIP does not contain.
 */

type StyleTokens = Omit<Analysis, 'url' | 'downloadUrl'>;

function toStyleTokens(analysis: Analysis): StyleTokens {
  const { palette, typography, spacing, radii, shadows } = analysis;
  return { palette, typography, spacing, radii, shadows };
}

function escapeCssString(value: string): string {
  // CSS strings must escape control characters as well as quotes and backslashes.
  // oxlint-disable-next-line no-control-regex -- Matching controls here is intentional.
  return value.replace(/[\0-\x1F\x7F"\\]/g, (character) => {
    if (character === '"') return '\\"';
    if (character === '\\') return '\\\\';
    return `\\${character.codePointAt(0)?.toString(16).toUpperCase()} `;
  });
}

function renderSection(name: string, declarations: string[]): string {
  if (declarations.length === 0) return `  /* ${name}: empty */`;
  return [`  /* ${name} */`, ...declarations.map((value) => `  ${value}`)].join('\n');
}

export function renderTokensCss(analysis: Analysis): string {
  const { palette, typography, spacing, radii, shadows } = analysis;
  const sections = [
    renderSection(
      'palette',
      palette.map((entry) => `${entry.variable}: ${entry.hex};`),
    ),
    renderSection('typography', [
      ...typography.families.map(
        (family, index) => `--font-family-${index + 1}: "${escapeCssString(family)}";`,
      ),
      ...typography.sizes.map((size, index) => `--font-size-${index + 1}: ${size};`),
      ...typography.weights.map(
        (weight, index) => `--font-weight-${index + 1}: ${weight};`,
      ),
    ]),
    renderSection(
      'spacing',
      spacing.map((value, index) => `--spacing-${index + 1}: ${value};`),
    ),
    renderSection(
      'radii',
      radii.map((value, index) => `--radius-${index + 1}: ${value};`),
    ),
    renderSection(
      'shadows',
      shadows.map((value, index) => `--shadow-${index + 1}: ${value};`),
    ),
  ];

  return `:root {\n${sections.join('\n\n')}\n}\n`;
}

export function renderTokensJson(analysis: Analysis): string {
  return JSON.stringify(toStyleTokens(analysis), null, 2);
}
