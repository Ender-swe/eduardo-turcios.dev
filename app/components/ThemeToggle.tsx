/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { flushSync } from 'react-dom';
import { useTheme } from '~/context/theme';
import { Moon, Sun } from './LicensedIcons';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  function switchTheme() {
    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      toggle();
      return;
    }
    document.startViewTransition(() => flushSync(toggle));
  }

  return (
    <button
      type='button'
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={switchTheme}
      className='theme-toggle'
    >
      <Sun className='sun' />
      <Moon className='moon' />
    </button>
  );
}
