/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useTheme } from '~/context/theme';
import { Moon, Sun } from './LicensedIcons';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type='button'
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className='p-2'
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
