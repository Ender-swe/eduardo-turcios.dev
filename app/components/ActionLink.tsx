/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { useState, type ComponentProps } from 'react';
import { Pixel } from './Icons';

type ActionLinkProps = ComponentProps<'a'> & {
  icon: 'folder' | 'document' | 'mail' | 'home';
  variant?: 'primary' | 'secondary';
};

export function ActionLink({
  icon,
  variant = 'secondary',
  children,
  className = '',
  ...link
}: ActionLinkProps) {
  // Some touch browsers only apply :active after the finger lifts.
  const [pressed, setPressed] = useState(false);
  return (
    <a
      {...link}
      className={`action-link ${className}`}
      data-pressed={pressed || undefined}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onTouchCancel={() => setPressed(false)}
    >
      <span className={`button ${variant}`}>
        <Pixel icon={icon} />
        {children}
      </span>
    </a>
  );
}
