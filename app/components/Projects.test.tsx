/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router';
import { projects } from '~/data/projects';
import { Projects } from './Projects';

function renderProjects() {
  render(
    <MemoryRouter>
      <Projects />
    </MemoryRouter>,
  );
}

describe('Projects', () => {
  it('shows selected projects before the remaining work is expanded', async () => {
    renderProjects();
    expect(document.getElementById('projects')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /selected projects/i, level: 2 })).toBeVisible();
    const titles = screen
      .getAllByRole('heading', { level: 3 })
      .filter((heading) => !heading.closest('details'));
    expect(titles.map((heading) => heading.textContent)).toEqual([
      'MelloClean',
      'Cueia.io',
      'Uber Dapp',
      'Grace Shopper Lime',
    ]);
    for (const title of titles) expect(title).toBeVisible();
    expect(screen.getByText('Heartbeat Detector')).not.toBeVisible();
    await userEvent.click(screen.getByText('More projects'));
    expect(screen.getByText('Heartbeat Detector')).toBeVisible();
  });

  it('links every title to a project page with matching description and technologies', async () => {
    renderProjects();
    await userEvent.click(screen.getByText('More projects'));
    for (const project of projects) {
      const link = screen.getByRole('link', { name: project.name });
      expect(link).toHaveAttribute('href', `/projects/${project.slug}`);
      const article = within(link.closest('article')!);
      expect(article.getByText(project.description)).toBeVisible();
      for (const item of project.tech.slice(0, 3)) expect(article.getByText(item)).toBeVisible();
    }
  });

  it('shows a website button only on cards with a website', async () => {
    renderProjects();
    await userEvent.click(screen.getByText('More projects'));
    for (const { name, website } of projects) {
      const card = screen.getByRole('heading', { name }).closest('article')!;
      const link = within(card).queryByRole('link', { name: 'Visit website' });
      if (!website) {
        expect(link).toBeNull();
        continue;
      }
      expect(link).toBeVisible();
      expect(link).toHaveAttribute('href', website);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('only offers a source link for documented public repositories', async () => {
    renderProjects();
    await userEvent.click(screen.getByText('More projects'));
    for (const { name, repository } of projects) {
      const link = screen.queryByRole('link', { name: `${name} on GitHub` });
      if (!repository) {
        expect(link).toBeNull();
        continue;
      }
      expect(link).toHaveAttribute('href', repository);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
