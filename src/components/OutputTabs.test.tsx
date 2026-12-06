import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderTokensCss, renderTokensJson } from '../lib/tokens';
import { analysisFixture } from '../test/fixtures';
import { OutputTabs } from './OutputTabs';

describe('OutputTabs', () => {
  it('shows tokens.css first', () => {
    render(<OutputTabs analysis={analysisFixture} />);

    expect(screen.getByRole('tab', { name: 'tokens.css' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tabpanel')).toHaveTextContent(
      renderTokensCss(analysisFixture),
      { normalizeWhitespace: false },
    );
  });

  it('switches to tokens.json when its tab is selected', async () => {
    render(<OutputTabs analysis={analysisFixture} />);

    await userEvent.click(screen.getByRole('tab', { name: 'tokens.json' }));

    expect(screen.getByRole('tab', { name: 'tokens.json' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tabpanel').textContent).toBe(
      renderTokensJson(analysisFixture),
    );
  });

  it('moves between tabs with the arrow keys', async () => {
    render(<OutputTabs analysis={analysisFixture} />);

    await userEvent.click(screen.getByRole('tab', { name: 'tokens.css' }));
    await userEvent.keyboard('{ArrowRight}');

    expect(screen.getByRole('tab', { name: 'tokens.json' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'tokens.json' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'tokens.css' })).toHaveFocus();
  });

  it('copies the visible file and confirms it', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    render(<OutputTabs analysis={analysisFixture} />);

    await user.click(screen.getByRole('tab', { name: 'tokens.json' }));
    await user.click(screen.getByRole('button', { name: 'Copy tokens.json' }));

    expect(writeText).toHaveBeenCalledWith(renderTokensJson(analysisFixture));
    expect(await screen.findByRole('status')).toHaveTextContent('Copied tokens.json');
  });

  it('tells the user how to recover when copying fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    render(<OutputTabs analysis={analysisFixture} />);

    await user.click(screen.getByRole('button', { name: 'Copy tokens.css' }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      "Couldn't copy. Select the code and copy it manually.",
    );
  });
});
