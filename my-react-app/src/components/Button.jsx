import React from 'react';
import './Button.css';

/**
 * Reusable Button component
 *
 * Props:
 *  - children   : button text / content
 *  - variant    : 'primary' | 'secondary' | 'outline' | 'ghost'
 *  - size       : 'sm' | 'md' | 'lg'
 *  - onClick    : click handler
 *  - type       : html button type (default 'button')
 *  - disabled   : boolean
 *  - fullWidth  : boolean – stretches to 100% width
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      className={[
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        fullWidth ? 'btn--full' : '',
        disabled ? 'btn--disabled' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
