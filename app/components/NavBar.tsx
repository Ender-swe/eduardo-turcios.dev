/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { ActionLink } from './ActionLink';
import { Monogram } from './Icons';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];

export function NavBar() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    if (!onHome) return;

    const anchors = [...sections.map(({ id }) => id), 'contact'].map((id) =>
      document.getElementById(id),
    );
    function update() {
      setScrolled(window.scrollY > 32);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = 'hero';
      for (const anchor of anchors) {
        if (anchor && anchor.getBoundingClientRect().top <= window.innerHeight * 0.32) {
          current = anchor.id;
        }
      }
      setActive(atEnd ? 'contact' : current);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname, onHome]);

  function close() {
    setOpen(false);
  }

  const current = onHome ? active : 'projects';
  return (
    <header
      className={`masthead ${!onHome || scrolled || open ? 'solid' : ''}`}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className='wrap nav-row'>
        <a href='/#hero' aria-label='Eduardo Turcios home' className='brand' onClick={close}>
          <Monogram />
        </a>
        <ActionLink className='contact-link' icon='mail' href='/#contact' onClick={close}>
          Contact
        </ActionLink>
        <button
          ref={toggle}
          className='menu-toggle'
          type='button'
          aria-label='Toggle navigation'
          aria-expanded={open}
          aria-controls='nav'
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        {open && (
          <button
            type='button'
            className='menu-shade'
            aria-label='Close navigation'
            tabIndex={-1}
            onClick={close}
          />
        )}
        <nav id='nav' className={open ? 'open' : ''} aria-label='Main'>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              aria-current={current === id ? 'location' : undefined}
              href={`/#${id}`}
              onClick={close}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
