/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useTheme } from '~/context/theme';
import { Moon, Sun } from './icons';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type='button'
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className='cursor-pointer text-[var(--color-muted)] transition-all hover:text-[var(--color-accent)] hover:drop-shadow-[0_0_6px_rgba(0,212,255,0.5)]'
    >
      {theme === 'dark' ? (
        /* Sun icon */
        <Sun />
      ) : (
        <Moon />
      )}
    </button>
  );
}
