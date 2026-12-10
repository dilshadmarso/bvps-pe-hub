import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BottomNav } from './BottomNav';

describe('BottomNav', () => {
  it('renders the five main destinations and marks Home active', () => {
    render(<BottomNav activeTab="home" onChange={() => undefined} />);
    for (const label of ['Home', 'SOW', 'Assessment', 'Apps', 'More']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('changes to Assessment when selected', async () => {
    const onChange = vi.fn();
    render(<BottomNav activeTab="home" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Assessment' }));
    expect(onChange).toHaveBeenCalledWith('assessment');
  });
});
