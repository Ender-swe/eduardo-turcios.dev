import { useEffect, useRef, useState } from 'react';
import { portfolioRepository } from '~/data/projects';
import type { Profile } from '~/load-context';
import { Monogram, Pixel } from './Icons';
import { SocialLinks } from './Hero';

export function Contact({ profile }: { profile: Profile }) {
  const [message, setMessage] = useState('');
  const address = useRef<HTMLAnchorElement>(null);
  const timeout = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage('Email copied');
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setMessage('Email selected. Copy it from your browser.');
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setMessage(''), 3000);
  }

  return (
    <footer id='contact'>
      <div className='wrap'>
        <h2>
          Get in touch<span>.</span>
        </h2>
        {profile.email && (
          <div className='email-row'>
            <a ref={address} className='email' href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              type='button'
              onClick={copyEmail}
              aria-label='Copy email address'
              title='Copy email address'
            >
              <svg
                width='21'
                height='21'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.8'
                aria-hidden='true'
              >
                <rect x='8' y='8' width='13' height='13' rx='2' />
                <path d='M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8c0 1.2 1 2 2 2' />
              </svg>
            </button>
            <p role='status'>{message}</p>
          </div>
        )}
        <div className='foot-row'>
          <a href='#hero' aria-label='Back to top' className='brand'>
            <Monogram />
          </a>
          <SocialLinks profile={profile} />
          <div className='footer-links'>
            <a href={portfolioRepository} target='_blank' rel='noopener noreferrer'>
              <Pixel icon='terminal' />
              View code
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target='_blank' rel='noopener noreferrer'>
                <Pixel icon='document' />
                View resume
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
