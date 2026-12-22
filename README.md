<h1 align="center">eduardo-turcios.dev</h1>

<p align="center">
  My software projects, a Houston sunset, and a cat with push access.
</p>

<p align="center">
  <a href="https://www.eduardo-turcios.dev/"><strong>Visit the portfolio</strong></a>
  &nbsp; · &nbsp;
  <a href="#run-locally">Run locally</a>
  &nbsp; · &nbsp;
  <a href="#deployment">Deployment</a>
</p>

<a href="https://www.eduardo-turcios.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/previews/portfolio-dark.jpg">
    <img src=".github/previews/portfolio-light.jpg" width="100%" alt="Eduardo Turcios’s portfolio, with a developer and a cat looking out over the Houston skyline from a rooftop.">
  </picture>
</a>

## On the rooftop

I’m Eduardo Turcios, a software engineer and Marine Corps veteran based in Houston. I built this portfolio with React 19, React Router 7, TypeScript, and Tailwind CSS 4.

**Switch to dark mode.** The sun sets over the city. The [clock](app/components/Hero.tsx) keeps Houston time wherever you are. The [boots on the wire](public/images/rooftop-boots.svg) sit on a separate SVG layer so they can sway in the breeze or stay still when you prefer reduced motion.

**Listen closely.** The browser plays my arrangement of Radiohead’s *Let Down*. I wrote the [score in TypeScript](app/lib/letDown.ts) and used the Web Audio API to synthesize each note. The five-note guitar pattern drifts across the bar lines while the drums keep time.

<details>
  <summary><strong>Can you pet the cat?</strong></summary>

Yes. Open the [404 page](https://www.eduardo-turcios.dev/404.html), click the tabby asleep on the keyboard, and watch the tip of his tail.

The [cat is a button](app/components/NotFound.tsx), so you can also tab to him and press Space. With reduced motion enabled, each press switches between two still poses instead of playing the [25-frame animation](app/css/not-found.css).

</details>

## Run locally

Use **Node.js 24** to match the deployment workflow. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). The [default profile](app/load-context.ts) works without an `.env` file.

To change the profile, copy [`.env.example`](.env.example) to `.env` before starting the server or building the site. These values are public. Leave `PORTFOLIO_EMAIL` or `PORTFOLIO_RESUME_URL` blank to hide the corresponding links.

## How project pages work

Each entry in [`projects.ts`](app/data/projects.ts) supplies a [homepage card](app/components/Projects.tsx) and a [detail page](app/routes/projects.$slug.tsx). The [build configuration](react-router.config.ts) reads the same list to pre-render every project URL, so a visitor can read a project before JavaScript loads.

The [portfolio’s own project page](https://www.eduardo-turcios.dev/projects/portfolio-site/) renders [ABOUT.md](ABOUT.md). The other projects use the `bullets` in their entries. Adding an `image` moves a card from **More projects** to **Selected projects**.

## Deployment

On pushes to `main`, [GitHub Actions](.github/workflows/deploy.yml) runs these checks and builds the static site for GitHub Pages.

```sh
npm run typecheck
npm test
GITHUB_PAGES=true npm run build
```

The workflow checks the generated HTML, route data, and artwork before publishing `build/client/`. React Router’s fallback becomes `404.html`, so missing URLs take visitors to the cat.

Use `npm start` to build and preview the static site locally. Running `npm run build` without `GITHUB_PAGES=true` also produces a server build.

<details>
  <summary><strong>Preview the static site with Docker</strong></summary>

The [Dockerfile](Dockerfile) builds the same static site and serves it with [Nginx](nginx.conf) at [localhost:3000](http://localhost:3000).

```sh
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

</details>
