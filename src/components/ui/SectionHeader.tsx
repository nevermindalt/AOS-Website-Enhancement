import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './SectionHeader.scss';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  split?: boolean;
  className?: string;
  children?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  split = false,
  className,
  children
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'section-header',
        align === 'center' && 'section-header--center',
        split && 'section-header--split',
        className
      )}
    >
      <div className="section-header__main">
        {eyebrow && <span className={cn('eyebrow', light && 'eyebrow--gold')}>{eyebrow}</span>}
        <h2 className={cn('section-title', light && 'section-title--white')}>{title}</h2>
        {!split && subtitle && (
          <p className={cn('section-subtitle', light && 'section-subtitle--light')}>{subtitle}</p>
        )}
        {children}
      </div>
      {split && subtitle && (
        <p className={cn('section-subtitle', light && 'section-subtitle--light')}>{subtitle}</p>
      )}
    </div>
  );
}
