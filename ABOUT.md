## Behind the site

I built this portfolio with TypeScript, React 19, and React Router 7. Each project has its own URL. React Router pre-renders the homepage and all the project pages at build time, so visitors can read them before JavaScript loads.

## A Houston sunset

The skyline is a WebP illustration. The stars are separate SVGs animated with CSS, so they can sit still when a visitor prefers reduced motion. The clock uses Houston time regardless of where the visitor lives.

## Sound

Music starts automatically or, if the browser requires it, after the first interaction. The browser synthesizes a short chord progression with the Web Audio API. The site schedules each note against the audio clock and fades the music out when the listener switches it off.
