import { describe, expect, it } from 'vitest';
import { analysisFixture } from '../test/fixtures';
import { renderTokensCss, renderTokensJson } from './tokens';

describe('renderTokensCss', () => {
  it('matches the tokens.css the backend packages in the archive', () => {
    expect(renderTokensCss(analysisFixture)).toBe(
      [
        ':root {',
        '  /* palette */',
        '  --color-text: #1a1d24;',
        '  --color-background: #ffffff;',
        '  --color-primary: #2f5bff;',
        '',
        '  /* typography */',
        '  --font-family-1: "Inter";',
        '  --font-family-2: "Georgia";',
        '  --font-size-1: 14px;',
        '  --font-size-2: 1.5rem;',
        '  --font-weight-1: 400;',
        '  --font-weight-2: 700;',
        '',
        '  /* spacing */',
        '  --spacing-1: 8px;',
        '  --spacing-2: 16px;',
        '',
        '  /* radii */',
        '  --radius-1: 4px;',
        '',
        '  /* shadows: empty */',
        '}',
        '',
      ].join('\n'),
    );
  });

  it('escapes quotes, backslashes and control characters in font families', () => {
    const css = renderTokensCss({
      ...analysisFixture,
      typography: { families: ['A"B\\C\nD'], sizes: [], weights: [] },
    });

    expect(css).toContain('--font-family-1: "A\\"B\\\\C\\A D";');
  });
});

describe('renderTokensJson', () => {
  it('matches the tokens.json the backend packages, without request metadata', () => {
    const { palette, typography, spacing, radii, shadows } = analysisFixture;

    expect(renderTokensJson(analysisFixture)).toBe(
      JSON.stringify({ palette, typography, spacing, radii, shadows }, null, 2),
    );
    expect(renderTokensJson(analysisFixture)).not.toContain('downloadUrl');
  });
});
