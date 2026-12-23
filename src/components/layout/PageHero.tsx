import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './PageHero.scss';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  align?: 'left' | 'center';
  actions?: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  title,
  subtitle,
  image,
  align = 'left',
  actions,
  children
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'page-hero',
        image && 'page-hero--image',
        align === 'center' && 'page-hero--center'
      )}
    >
      {image && (
        <div className="page-hero__media" data-parallax="-0.22">
          <img src={image} alt="" loading="eager" />
        </div>
      )}

      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="page-hero__glow page-hero__glow--one" data-parallax="0.14" aria-hidden="true" />
      <div className="page-hero__glow page-hero__glow--two" data-parallax="-0.1" aria-hidden="true" />
      <div className="page-hero__grid-pattern" data-parallax="0.08" aria-hidden="true" />

      <div className="container page-hero__inner">
        <h1 className="page-hero__title">
          <span className="page-hero__title-mask">
            <span
              className="page-hero__title-line"
              style={{ '--delay': '0.14s' } as CSSProperties}
            >
              {title}
            </span>
          </span>
        </h1>

        {subtitle && (
          <p className="page-hero__subtitle" style={{ '--delay': '0.45s' } as CSSProperties}>
            {subtitle}
          </p>
        )}

        {actions && (
          <div className="page-hero__actions" style={{ '--delay': '0.56s' } as CSSProperties}>
            {actions}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
