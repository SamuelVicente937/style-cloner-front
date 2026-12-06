import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DownloadButton } from './DownloadButton';

describe('DownloadButton', () => {
  it('links to the archive on the backend origin, not the frontend origin', () => {
    render(<DownloadButton url="/api/download/3f2b8c1e-8d4a-4c7b-9e2f-1a2b3c4d5e6f" />);

    const link = screen.getByRole('link', { name: 'Download style-tokens.zip' });
    expect(link).toHaveAttribute(
      'href',
      'http://localhost:3000/api/download/3f2b8c1e-8d4a-4c7b-9e2f-1a2b3c4d5e6f',
    );
    expect(link).toHaveAttribute('download', 'style-tokens.zip');
  });

  it('tells the user the link expires', () => {
    render(<DownloadButton url="/api/download/x" />);

    expect(
      screen.getByText('The download link expires 15 minutes after the analysis.'),
    ).toBeVisible();
  });
});
