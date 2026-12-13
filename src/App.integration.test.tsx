import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('PE Hub integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('plays intro, selects teacher and navigates through tabs', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: /skip/i }));
    await userEvent.click(screen.getByRole('button', { name: /T1 Demo Teacher 1/i }));

    expect(screen.getByText(/First commitment · preview|No further commitments listed/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'SOW' }));
    expect(screen.getByRole('heading', { name: 'SOW' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Assessment' }));
    expect(screen.getByRole('heading', { name: 'Assessment' })).toBeInTheDocument();
  });
});
