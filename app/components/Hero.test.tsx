/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { profile as defaults } from '~/load-context';
import { Hero } from './Hero';

const profile = { ...defaults, email: 'test@example.org' };

describe('Hero', () => {
  it('omits email controls when the address is unset', () => {
    render(<Hero profile={{ ...profile, email: '' }} />);
    expect(screen.queryByRole('link', { name: 'Email' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Copy email address' })).toBeNull();
  });

  it('introduces the engineer by name, including a multi-word surname', () => {
    render(<Hero profile={{ ...profile, name: 'Test Van Dale' }} />);
    expect(document.getElementById('hero')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Van Dale');
    expect(screen.getByText('Software engineer', { selector: '.titles span' })).toBeVisible();
    expect(screen.getByText(/Marine Corps veteran building web apps/)).toBeVisible();
  });

  it('opens the configured resume in a new tab', () => {
    const resumeUrl = 'https://example.org/shared/resume';
    render(<Hero profile={{ ...profile, resumeUrl }} />);
    const link = screen.getByRole('link', { name: 'Resume' });
    expect(link).toHaveAttribute('href', resumeUrl);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('hides the resume link when no URL is configured', () => {
    render(<Hero profile={{ ...profile, resumeUrl: '' }} />);
    expect(screen.queryByRole('link', { name: /resume/i })).toBeNull();
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute(
      'href',
      '#projects',
    );
  });

  it('releases touch feedback when a tap ends or is cancelled', () => {
    render(<Hero profile={{ ...profile, resumeUrl: 'https://example.org/resume' }} />);
    const projects = screen.getByRole('link', { name: 'View projects' });
    const resume = screen.getByRole('link', { name: 'Resume' });

    fireEvent.touchStart(projects);
    expect(projects).toHaveAttribute('data-pressed');
    expect(resume).not.toHaveAttribute('data-pressed');
    fireEvent.touchCancel(projects);
    expect(projects).not.toHaveAttribute('data-pressed');

    fireEvent.touchStart(resume);
    expect(resume).toHaveAttribute('data-pressed');
    fireEvent.touchEnd(resume);
    expect(resume).not.toHaveAttribute('data-pressed');
  });

  it('uses the supplied profile for external links and email', () => {
    render(<Hero profile={profile} />);
    for (const [name, href] of [
      ['GitHub', `https://github.com/${profile.github}`],
      ['LinkedIn', profile.linkedin],
    ]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    );
  });

  it('shows local time in Houston', async () => {
    render(<Hero profile={profile} />);
    expect(await screen.findByText(/\d+:\d\d (AM|PM)/i)).toBeVisible();
  });
});
