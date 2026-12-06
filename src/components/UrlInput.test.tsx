import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { UrlInput } from './UrlInput';

describe('UrlInput', () => {
  it('submits the entered URL', async () => {
    const onSubmit = vi.fn();
    render(<UrlInput onSubmit={onSubmit} loading={false} />);

    await userEvent.type(screen.getByLabelText('Website URL'), 'https://example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Clone styles' }));

    expect(onSubmit).toHaveBeenCalledWith('https://example.com');
  });

  it('adds https:// when the scheme is missing', async () => {
    const onSubmit = vi.fn();
    render(<UrlInput onSubmit={onSubmit} loading={false} />);

    await userEvent.type(screen.getByLabelText('Website URL'), '  example.com/pricing {Enter}');

    expect(onSubmit).toHaveBeenCalledWith('https://example.com/pricing');
  });

  it.each(['', 'ftp://example.com', 'not a url'])(
    'rejects %j without submitting',
    async (value) => {
      const onSubmit = vi.fn();
      render(<UrlInput onSubmit={onSubmit} loading={false} />);

      if (value) await userEvent.type(screen.getByLabelText('Website URL'), value);
      await userEvent.click(screen.getByRole('button', { name: 'Clone styles' }));

      expect(onSubmit).not.toHaveBeenCalled();
      expect(screen.getByText('Enter a website address, like https://example.com.')).toBeVisible();
      expect(screen.getByLabelText('Website URL')).toHaveAttribute('aria-invalid', 'true');
    },
  );

  it('clears the validation message once the user edits the field', async () => {
    render(<UrlInput onSubmit={vi.fn()} loading={false} />);
    await userEvent.click(screen.getByRole('button', { name: 'Clone styles' }));

    await userEvent.type(screen.getByLabelText('Website URL'), 'e');

    expect(
      screen.queryByText('Enter a website address, like https://example.com.'),
    ).not.toBeInTheDocument();
  });

  it('disables the form and shows progress while loading', () => {
    render(<UrlInput onSubmit={vi.fn()} loading />);

    expect(screen.getByRole('button', { name: 'Cloning styles…' })).toBeDisabled();
    expect(screen.getByLabelText('Website URL')).toBeDisabled();
  });
});
