/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useEffect, useState } from 'react';
import { ThemeContext, type Theme } from '~/context/theme';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import type { Route } from './+types/root';
import './css/app.css';
import './css/fonts.css';
import { SoundToggle } from '~/components/SoundToggle';
import { ThemeToggle } from '~/components/ThemeToggle';
import { NavBar } from '~/components/NavBar';
import { NotFound } from '~/components/NotFound';

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/et.svg', type: 'image/svg+xml' },
  {
    rel: 'preload',
    href: '/fonts/dm-sans.woff2',
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  },
];

// Resolve the theme before the prerendered page paints.
const initTheme = `
  (() => {
    let theme;
    try { theme = localStorage.getItem("theme"); } catch {}
    if (theme !== "light" && theme !== "dark") {
      theme = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    document.documentElement.dataset.theme = theme;
  })();
`;

export function Layout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    function syncTheme() {
      try {
        const stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') {
          setTheme(stored);
          return;
        }
      } catch {
        // Storage may be disabled.
      }
      setTheme(media.matches ? 'light' : 'dark');
    }
    syncTheme();
    media.addEventListener('change', syncTheme);
    return () => media.removeEventListener('change', syncTheme);
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Keep the selection in memory when storage is disabled.
    }
  };

  return (
    <ThemeContext.Provider value={{ theme: theme ?? 'dark', toggle }}>
      <html lang='en' data-theme={theme ?? undefined} suppressHydrationWarning>
        <head>
          <meta charSet='utf-8' />
          <meta name='viewport' content='width=device-width, initial-scale=1' />
          <script dangerouslySetInnerHTML={{ __html: initTheme }} />
          <meta name='theme-color' content={theme === 'light' ? '#edf7ff' : '#0a0b1c'} />
          <Meta />
          <Links />
        </head>
        <body>
          {children}
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    </ThemeContext.Provider>
  );
}

export default function App() {
  return (
    <>
      <a className='skip' href='#main'>
        Skip to content
      </a>
      <NavBar />
      <div className='floating-controls'>
        <SoundToggle />
        <ThemeToggle />
      </div>
      <Outlet />
    </>
  );
}

// The static host serves the pre-rendered fallback only for missing URLs.
export const HydrateFallback = NotFound;

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!';
  let details = 'An unexpected error occurred.';
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) return <NotFound />;
    message = 'Error';
    details = error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className='detail wrap' id='main'>
      <h1>{message}</h1>
      <p>{details}</p>
      <a className='text-link' href='/'>
        Return home
      </a>
      {stack && (
        <pre className='w-full overflow-x-auto p-4'>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
