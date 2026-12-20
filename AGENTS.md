# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server with HMR at http://localhost:5173
npm run build      # Production build (outputs to build/)
npm start          # Run production server (port 3000)
npm run typecheck  # Generate React Router types + TypeScript type check
```

No test or lint commands are configured.

## Architecture

This is a **React Router 7** full-stack app with SSR enabled (`react-router.config.ts`: `ssr: true`), using React 19, TypeScript, and Tailwind CSS 4.

**Path alias:** `~/` maps to `./app/`

**Route flow:**

- `app/routes.ts` — route config (currently only an index route)
- `app/root.tsx` — root layout wrapping all routes; provides HTML scaffold, `<Meta>`, `<Links>`, `<Scripts>`, and error boundary
- `app/routes/home.tsx` — home route, renders page sections (Hero, etc.)
- `app/components/Hero.tsx` — Hero/intro section (name, bio, social links)

**Styling:**

- `app/css/app.css` — Tailwind entry point + custom font-family theme variable
- `app/css/fonts.css` — `@font-face` declarations for the Gravity font family
- `app/assets/fonts/` — 13 variants of the Gravity font (UltraLight → Bold, with italics)
- Dark mode is supported via Tailwind's `dark:` utilities

**React Router types** are auto-generated into `.react-router/types/` — run `npm run typecheck` to regenerate after adding routes.

**Docker:** Multi-stage Dockerfile builds and serves on port 3000 via `@react-router/serve`.

## Environment Variables

Copy `.env.example` to `.env` and fill in the values before starting the dev or production server:

```bash
cp .env.example .env
```

| Variable                 | Required | Description                                                        |
| ------------------------ | -------- | ------------------------------------------------------------------ |
| `PORTFOLIO_USERNAME`     | Yes      | GitHub username used to fetch `ABOUT.md` and other profile content |
| `PORTFOLIO_NAME`         | Yes      | Full display name shown in the Hero section                        |
| `PORTFOLIO_EMAIL`        | Yes      | Contact email shown in the Hero section                            |
| `PORTFOLIO_PHONE`        | No       | Contact phone number shown in the Hero section                     |
| `PORTFOLIO_LINKEDIN_URL` | No       | LinkedIn profile URL shown in the Hero section                     |

**How it works:**

- `app/load-context.ts` augments `AppLoadContext` with typed fields and exports `getLoadContext`, which reads env vars once per request.
- The production server (`server.ts`) passes `getLoadContext` to `@react-router/express`'s `createRequestHandler`, making the values available as the `context` argument in every server loader and action.
- The Vite dev server does not use the custom `getLoadContext`; set the variable in your shell or `.env` file and access it via `context.githubUsername` in server loaders.
