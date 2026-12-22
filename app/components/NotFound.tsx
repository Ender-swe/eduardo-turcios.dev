/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useRef, useState } from 'react';
import { ActionLink } from './ActionLink';
import { Monogram } from './Icons';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';
import '~/css/not-found.css';

function Pixel404() {
  return (
    <div className='lost-number' aria-hidden='true'>
      <svg viewBox='0 0 49 19' fill='currentColor' fillRule='evenodd'>
        <defs>
          <path
            id='four'
            d='M7 0H13V10H15V14H13V17H8V14H0V7H1V6H2V5H3V4H4V3H5V2H6V1H7ZM8 5H7V6H6V7H5V8H4V10H8Z'
          />
          <g id='digits'>
            <use href='#four' />
            <path
              transform='translate(17)'
              d='M3 0H12V1H14V3H15V14H14V16H12V17H3V16H1V14H0V3H1V1H3ZM6 4V5H5V12H6V13H9V12H10V5H9V4Z'
            />
            <use href='#four' x='34' />
          </g>
        </defs>
        <use href='#digits' y='2' fill='var(--digit-shadow)' />
        <use href='#digits' y='1' fill='var(--digit-edge)' />
        <use href='#digits' />
      </svg>
    </div>
  );
}

function NightShift() {
  const [pets, setPets] = useState(0);
  const tail = useRef<HTMLSpanElement>(null);
  // Reduced motion alternates two still poses.
  const pose = pets % 2 ? 'lifted' : 'curled';

  function petCat() {
    if (tail.current?.getAnimations?.().length) return;
    setPets((count) => count + 1);
  }

  return (
    <div className='lost-scene'>
      <div className='lost-terminal' aria-hidden='true'>
        <span>$ git push</span>
        <strong>ERROR 404: ROUTE_NOT_FOUND</strong>
        <span>
          $ <i />
        </span>
      </div>
      <button
        className='lost-cat'
        type='button'
        aria-label='Pet the cat'
        aria-description='A tabby sleeps on the keyboard, his tail curled beneath his whiskers.'
        title='Pet the cat'
        onClick={petCat}
      >
        <span
          key={pets}
          ref={tail}
          className='lost-tail'
          data-flick={pets ? pose : undefined}
          aria-hidden='true'
        />
      </button>
      <span className='sr-only' role='status'>
        {pets > 0 && <span key={pets}>The tip of his tail twitches.</span>}
      </span>
    </div>
  );
}

export function NotFound() {
  return (
    <main id='main' className='lost'>
      <title>404 — Page not found</title>
      <meta name='robots' content='noindex' />
      <header className='wrap lost-header'>
        <a href='/' aria-label='Eduardo Turcios home' className='brand'>
          <Monogram />
        </a>
        <div className='floating-controls'>
          <SoundToggle />
          <ThemeToggle />
        </div>
      </header>
      <div className='wrap lost-content'>
        <Pixel404 />
        <h1>
          <span className='sr-only'>404 — </span>Page not found<span>.</span>
        </h1>
        <p>The cat pushed to production.</p>
        <div className='actions'>
          <ActionLink href='/' icon='home' variant='primary'>
            Back home
          </ActionLink>
          <ActionLink href='/#projects' icon='folder' className='hero-action'>
            View projects
          </ActionLink>
        </div>
      </div>
      <div className='lost-workspace'>
        <NightShift />
      </div>
    </main>
  );
}
