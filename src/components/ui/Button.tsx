import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { IconName } from '../../types';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';
import './Button.scss';

export type ButtonVariant = 'primary' | 'gold' | 'ghost' | 'outline' | 'light' | 'dark';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  to?: string;
  href?: string;
  external?: boolean;
  className?: string;
  cursorLabel?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  'aria-label'?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'right',
  to,
  href,
  external = false,
  className,
  cursorLabel,
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel
}: ButtonProps) {
  const classes = cn('btn', `btn--${variant}`, `btn--${size}`, fullWidth && 'btn--full', className);
  const iconNode = icon ? <Icon name={icon} size={size === 'sm' ? 15 : 17} /> : null;

  const content = (
    <>
      {icon && iconPosition === 'left' && iconNode}
      <span>{children}</span>
      {icon && iconPosition === 'right' && iconNode}
    </>
  );

  const commonProps = {
    className: classes,
    'data-magnetic': true,
    'data-cursor': cursorLabel,
    onClick,
    'aria-label': ariaLabel
  };

  if (to) {
    return (
      <Link to={to} {...commonProps}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        {...commonProps}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} {...commonProps}>
      {content}
    </button>
  );
}
