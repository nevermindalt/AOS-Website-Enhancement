import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';
import './ProjectCard.scss';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  className?: string;
}

export function ProjectCard({ project, featured = false, className }: ProjectCardProps) {
  return (
    <article className={cn('project-tile', featured && 'project-tile--featured', className)}>
      <Link
        to={`/realisations/${project.slug}`}
        className="project-tile__link"
        data-cursor="Voir"
        aria-label={`Voir le projet ${project.title}`}
      >
        <div className="project-tile__media">
          <img src={project.image} alt={project.title} loading="lazy" />
          <span className="project-tile__year">{project.year}</span>
          <span className="project-tile__arrow" aria-hidden="true">
            <Icon name="arrow-up-right" size={18} />
          </span>
        </div>
        <div className="project-tile__content">
          <span className="project-tile__meta">
            {project.service} &middot; {project.client}
          </span>
          <h3>{project.title}</h3>
          <p>{project.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
