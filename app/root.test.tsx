/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorBoundary, HydrateFallback } from './root';
import type { Route } from './+types/root';

function renderError(status: number, statusText: string) {
  const error = { status, statusText, internal: false, data: null };
  render(<ErrorBoundary {...({ error } as Route.ErrorBoundaryProps)} />);
}

describe('Missing pages', () => {
  it('offers working destinations from a 404', () => {
    renderError(404, 'Not Found');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('404 — Page not found');
    expect(screen.getByRole('link', { name: 'Back home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute(
      'href',
      '/#projects',
    );
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  it('ignores repeated clicks until the tail twitch finishes', () => {
    renderError(404, 'Not Found');
    expect(screen.getByText('The cat pushed to production.')).toBeVisible();
    const cat = screen.getByRole('button', { name: 'Pet the cat' });
    expect(cat).toHaveAccessibleDescription(/tabby sleeps on the keyboard/i);
    expect(cat.querySelector('[data-flick]')).toBeNull();
    fireEvent.click(cat);
    const tail = cat.querySelector('[data-flick]');
    expect(tail).toHaveAttribute('data-flick', 'lifted');
    const animations = [{ playState: 'running' }];
    Object.assign(tail!, { getAnimations: () => animations });
    fireEvent.click(cat);
    fireEvent.click(cat);
    expect(cat.querySelector('[data-flick]')).toBe(tail);
    animations.pop();
    fireEvent.click(cat);
    expect(tail).not.toBeInTheDocument();
    expect(cat.querySelector('[data-flick]')).toHaveAttribute('data-flick', 'curled');
  });

  it('renders the interactive cat in the static fallback too', () => {
    render(<HydrateFallback />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('404 — Page not found');
    fireEvent.click(screen.getByRole('button', { name: 'Pet the cat' }));
    expect(screen.getByRole('status')).toHaveTextContent('The tip of his tail twitches.');
  });

  it('keeps other errors distinct from a 404', () => {
    renderError(503, 'Service Unavailable');
    expect(screen.getByText('Service Unavailable')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Pet the cat' })).toBeNull();
  });
});
