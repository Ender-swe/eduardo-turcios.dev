/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { createMemoryRouter, RouterContextProvider, RouterProvider } from 'react-router';
import { projects } from '~/data/projects';
import ProjectDetail, { clientLoader, loader } from './projects.$slug';
import type { Route } from './+types/projects.$slug';

function loadProject(slug: string) {
  return loader({ params: { slug } } as Route.LoaderArgs);
}

function renderProject(slug: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/projects/:slug',
        id: 'detail',
        element: <ProjectDetail />,
      },
    ],
    {
      initialEntries: [`/projects/${slug}`],
      hydrationData: { loaderData: { detail: loadProject(slug) } },
    },
  );
  render(<RouterProvider router={router} />);
}

describe('Project details', () => {
  it('returns a 404 for unknown slugs', () => {
    expect(() => loadProject('unknown')).toThrow(expect.objectContaining({ status: 404 }));
  });

  it('rejects missing static projects before requesting their data', () => {
    const serverLoader = vi.fn();
    const url = new URL('https://example.com/projects/unknown');
    const args = {
      params: { slug: 'unknown' },
      pattern: '/projects/:slug',
      context: new RouterContextProvider(),
      request: new Request(url),
      url,
      serverLoader,
    };
    expect(() => clientLoader(args)).toThrow(expect.objectContaining({ status: 404 }));
    expect(serverLoader).not.toHaveBeenCalled();
  });

  it.each(projects)('renders $name with its highlights and all technologies', (project) => {
    renderProject(project.slug);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.name);
    for (const item of [...project.bullets, ...project.tech]) {
      expect(screen.getByText(item)).toBeVisible();
    }
    expect(screen.getByRole('link', { name: /back to projects/i })).toHaveAttribute(
      'href',
      '/#projects',
    );
  });

  it('renders bundled Markdown for the portfolio', () => {
    renderProject('portfolio-site');
    expect(screen.getByRole('heading', { name: 'Behind the site' })).toBeVisible();
  });

  it('links to the live cleaning service and its organization repository', () => {
    renderProject('melloclean');
    expect(screen.getByRole('link', { name: 'Visit website' })).toHaveAttribute(
      'href',
      'https://melloclean.com/',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Permello/melloclean.com',
    );
  });
});
