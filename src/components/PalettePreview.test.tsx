import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { analysisFixture } from '../test/fixtures';
import { PalettePreview } from './PalettePreview';

describe('PalettePreview', () => {
  it('renders one swatch per color with its variable, hex and role', () => {
    render(<PalettePreview palette={analysisFixture.palette} />);

    const swatches = within(screen.getByRole('list', { name: 'Palette' })).getAllByRole(
      'listitem',
    );
    expect(swatches).toHaveLength(3);

    const primary = swatches[2];
    expect(within(primary).getByText('--color-primary')).toBeVisible();
    expect(within(primary).getByText('#2f5bff')).toBeVisible();
    expect(within(primary).getByText('Primary')).toBeVisible();
    expect(primary.querySelector('.swatch-color')).toHaveStyle({
      backgroundColor: '#2f5bff',
    });
  });

  it('explains when no colors were found', () => {
    render(<PalettePreview palette={[]} />);

    expect(screen.getByText('No colors were found on this page.')).toBeVisible();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
