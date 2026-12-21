import { rename } from 'node:fs/promises';
import { join } from 'node:path';
import type { Config } from '@react-router/dev/config';
import { projects } from './app/data/projects';

export default {
  // Pages serves only pre-rendered files. Keep the Node server for other builds.
  ssr: process.env.GITHUB_PAGES !== 'true',
  prerender: ['/', ...projects.map(({ slug }) => `/projects/${slug}`)],
  async buildEnd({ reactRouterConfig: { ssr, buildDirectory } }) {
    if (ssr) return;
    const client = join(buildDirectory, 'client');
    await rename(join(client, '__spa-fallback.html'), join(client, '404.html'));
  },
} satisfies Config;
