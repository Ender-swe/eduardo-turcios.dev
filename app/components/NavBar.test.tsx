/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router';
import App from '~/root';
import { ThemeContext } from '~/context/theme';
import { NavBar } from './NavBar';

function renderNav(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <NavBar />
    </MemoryRouter>,
  );
  return screen.getByRole('button', { name: /toggle navigation/i });
}

describe('NavBar', () => {
  it('lets visitors switch themes without opening the mobile menu', () => {
    const toggle = vi.fn();
    render(
      <MemoryRouter>
        <ThemeContext.Provider value={{ theme: 'light', toggle }}>
          <App />
        </ThemeContext.Provider>
      </MemoryRouter>,
    );
    const themeButton = screen.getByRole('button', { name: 'Switch to dark mode' });
    expect(screen.getByRole('banner')).not.toContainElement(themeButton);
    fireEvent.click(themeButton);
    expect(toggle).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Toggle navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('uses homepage anchors that also work from detail pages', () => {
    renderNav('/projects/melloclean');
    for (const [name, id] of Object.entries({
      Home: 'hero',
      Projects: 'projects',
      Experience: 'experience',
      About: 'about',
      Contact: 'contact',
    })) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', `/#${id}`);
    }
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'location',
    );
  });

  it('opens and closes the menu on tap and when following a link', () => {
    const toggle = renderNav();
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation')).toHaveClass('open');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    const about = screen.getByRole('link', { name: 'About' });
    about.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(about);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps the menu open for a cancelled Contact tap and closes it on activation', () => {
    const toggle = renderNav();
    const contact = screen.getByRole('link', { name: 'Contact' });
    fireEvent.click(toggle);
    fireEvent.touchStart(contact);
    expect(contact).toHaveAttribute('data-pressed');
    fireEvent.touchCancel(contact);
    expect(contact).not.toHaveAttribute('data-pressed');
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    contact.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(contact);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('returns focus to the toggle on Escape', () => {
    const toggle = renderNav();
    fireEvent.click(toggle);
    const home = screen.getByRole('link', { name: 'Home' });
    home.focus();
    fireEvent.keyDown(home, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
