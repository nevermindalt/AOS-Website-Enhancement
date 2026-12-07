import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, projects } from '../../data/projects';
import type { ProjectCategory } from '../../types';
import { cn } from '../../utils/cn';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import './PortfolioSection.scss';

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="realisations" className="section section--light portfolio-section">
      <div className="container">
        <Reveal className="portfolio-header">
          <div className="portfolio-header__intro">
            <span className="eyebrow">Nos Réalisations</span>
            <h2 className="section-title">Unleashing Africa’s Potential</h2>
            <p className="body-text">
              Nous croyons fermement en la puissance transformative de l’innovation et de la
              créativité. Voici comment nous libérons cette énergie pour des marques et institutions
              leaders.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filtrer les réalisations">
            {projectCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={cn('filter-btn', activeFilter === category.id && 'active')}
                aria-pressed={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.id === 'all' ? `Tous (${projects.length})` : category.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="portfolio-grid">
          {visibleProjects.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              delay={index * 55}
              className={cn('project-card', project.featured && 'project-card--featured')}
            >
              <Link
                to={`/realisations/${project.slug}`}
                className="project-card__link"
                data-cursor="Voir"
                aria-label={`Voir le projet ${project.title}`}
              >
                <div className="project-card__media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__meta">
                    {project.service} &middot; {project.year}
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.excerpt}</p>
                  <span className="project-card__cta">
                    Voir l’étude de cas
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
