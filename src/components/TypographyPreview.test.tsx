import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { analysisFixture } from '../test/fixtures';
import { TypographyPreview } from './TypographyPreview';

describe('TypographyPreview', () => {
  it('renders each font family in its own face', () => {
    render(<TypographyPreview typography={analysisFixture.typography} />);

    expect(screen.getByText('Inter')).toBeVisible();
    expect(screen.getByTestId('family-sample-Georgia')).toHaveStyle({
      fontFamily: '"Georgia"',
    });
  });

  it('renders a sample at every font size, labelled with the size', () => {
    render(<TypographyPreview typography={analysisFixture.typography} />);

    for (const size of ['14px', '1.5rem']) {
      expect(screen.getByText(size)).toBeVisible();
      expect(screen.getByTestId(`size-sample-${size}`).style.fontSize).toBe(size);
    }
  });

  it('renders every font weight', () => {
    render(<TypographyPreview typography={analysisFixture.typography} />);

    expect(screen.getByTestId('weight-sample-700')).toHaveStyle({ fontWeight: '700' });
    expect(screen.getByText('400')).toBeVisible();
  });

  it('explains empty typography groups instead of rendering blanks', () => {
    render(<TypographyPreview typography={{ families: [], sizes: [], weights: [] }} />);

    expect(screen.getByText('No font families were found.')).toBeVisible();
    expect(screen.getByText('No font sizes were found.')).toBeVisible();
    expect(screen.getByText('No font weights were found.')).toBeVisible();
  });
});
