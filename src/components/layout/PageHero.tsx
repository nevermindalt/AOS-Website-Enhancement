import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import './PageHero.scss';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumb?: string;
  align?: 'left' | 'center';
  actions?: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumb,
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
        <div className="page-hero__media" data-parallax="-0.08">
          <img src={image} alt="" loading="eager" />
        </div>
      )}
      {image && <div className="page-hero__overlay" aria-hidden="true" />}
      {image && <div className="page-hero__fade" aria-hidden="true" />}

      <div className="container page-hero__inner">
        <nav className="page-hero__breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>{breadcrumb ?? title}</span>
        </nav>

        {eyebrow && <span className="eyebrow eyebrow--gold">{eyebrow}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        {actions && <div className="page-hero__actions">{actions}</div>}
        {children}
      </div>
    </section>
  );
}
