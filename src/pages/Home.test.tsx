import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { analysisFixture } from '../test/fixtures';
import { Home } from './Home';

describe('Home', () => {
  it('analyzes a URL and shows the extracted tokens with a download link', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(analysisFixture), {
          status: 201,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    );
    render(<Home />);

    await userEvent.type(screen.getByLabelText('Website URL'), 'example.com{Enter}');

    expect(await screen.findByRole('heading', { name: 'Palette' })).toBeVisible();
    expect(screen.getByText('https://example.com').closest('p')).toHaveTextContent(
      'Styles from https://example.com',
    );
    expect(screen.getByRole('heading', { name: 'Typography' })).toBeVisible();
    expect(screen.getByRole('tab', { name: 'tokens.css' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Download style-tokens.zip' })).toHaveAttribute(
      'href',
      `http://localhost:3000${analysisFixture.downloadUrl}`,
    );
  });

  it('announces progress while the analysis runs', async () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>(() => {})));
    render(<Home />);

    await userEvent.type(screen.getByLabelText('Website URL'), 'example.com{Enter}');

    expect(screen.getByText(/Reading styles from https:\/\/example\.com/)).toBeVisible();
  });

  it('shows API failures as an alert', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    render(<Home />);

    await userEvent.type(screen.getByLabelText('Website URL'), 'example.com{Enter}');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't reach the Style-Cloner API",
    );
    expect(screen.queryByRole('heading', { name: 'Palette' })).not.toBeInTheDocument();
  });
});
