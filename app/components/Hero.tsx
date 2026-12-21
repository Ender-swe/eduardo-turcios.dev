/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useEffect, useState } from 'react';
import type { Profile } from '~/load-context';
import { ActionLink } from './ActionLink';
import { GitHubIcon, LinkedInIcon, MailIcon, Pixel } from './Icons';

const titles = ['Software engineer', 'Full-stack developer', 'Marine Corps veteran'];

function HoustonTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className='location'>
      <Pixel icon='pin' /> Houston, TX
      {time && <span>{time}</span>}
    </div>
  );
}

export function SocialLinks({ profile }: { profile: Profile }) {
  return (
    <div className='socials'>
      <a
        href={`https://github.com/${profile.github}`}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='GitHub'
      >
        <GitHubIcon />
      </a>
      <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
        <LinkedInIcon />
      </a>
      {profile.email && (
        <a href={`mailto:${profile.email}`} aria-label='Email'>
          <MailIcon />
        </a>
      )}
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const [firstName, ...rest] = profile.name.split(' ');
  return (
    <section id='hero' aria-label='Introduction'>
      <div className='sky' aria-hidden='true' />
      <div className='constellation' aria-hidden='true'>
        <Pixel icon='sparkle' />
        <Pixel icon='sparkle' />
        <Pixel icon='sparkle' />
        <Pixel icon='sparkle' />
        <Pixel icon='sparkle' />
        <Pixel icon='sparkle' />
      </div>
      <div className='wrap hero-inner'>
        <div className='hero-copy'>
          <p className='eyebrow'>
            <Pixel icon='prompt' />
            <span className='sr-only'>{titles[0]}</span>
            <span className='titles' aria-hidden='true'>
              {titles.map((title, index) => (
                <span key={title}>
                  <span
                    style={{
                      animationDelay: `${index * 8}s, 0s`,
                      animationTimingFunction: `steps(${title.length}), step-end`,
                    }}
                  >
                    {title}
                  </span>
                </span>
              ))}
            </span>
          </p>
          <h1>
            <span className='name-line'>
              <span>{firstName}</span>
            </span>{' '}
            <span className='name-line'>
              <span>{rest.join(' ')}</span>
            </span>
          </h1>
          <p className='intro'>
            Full-stack developer and Marine Corps veteran building web apps with React, TypeScript,
            and .NET.
          </p>
          <div className='actions'>
            <ActionLink className='hero-action' href='#projects' variant='primary' icon='folder'>
              View projects
            </ActionLink>
            {profile.resumeUrl && (
              <ActionLink
                className='hero-action'
                icon='document'
                href={profile.resumeUrl}
                target='_blank'
                rel='noopener noreferrer'
              >
                Resume
              </ActionLink>
            )}
          </div>
        </div>
        <div className='hero-base'>
          <SocialLinks profile={profile} />
          <HoustonTime />
          <a href='#projects' aria-label='Scroll to projects' className='scroll-link'>
            <Pixel icon='scroll' />
          </a>
        </div>
      </div>
    </section>
  );
}
