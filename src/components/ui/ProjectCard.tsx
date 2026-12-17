import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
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
  const navigate = useNavigate();
  const articleRef = useRef<HTMLElement>(null);

  const openProject = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate(`/realisations/${project.slug}`);
      return;
    }

    const article = articleRef.current;
    const media = article?.querySelector<HTMLElement>('.project-tile__media');
    if (!article || !media) {
      navigate(`/realisations/${project.slug}`);
      return;
    }

    const rect = media.getBoundingClientRect();
    const computedRadius = window.getComputedStyle(media).borderRadius || '12px';
    const clone = document.createElement('div');
    clone.className = 'project-morph-clone';
    clone.style.top = `${rect.top}px`;
    clone.style.left = `${rect.left}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.borderRadius = computedRadius;
    clone.innerHTML = `
      <img src="${project.image}" alt="" />
      <div class="project-morph-clone__overlay"></div>
      <div class="project-morph-clone__caption">
        <span>${project.service}</span>
        <strong>${project.title}</strong>
      </div>
    `;

    document.body.appendChild(clone);
    media.style.opacity = '0';
    void clone.offsetHeight;

    clone.classList.add('is-expanding');
    clone.style.top = '0';
    clone.style.left = '0';
    clone.style.width = '100vw';
    clone.style.height = '100vh';
    clone.style.borderRadius = '0';

    window.setTimeout(() => {
      navigate(`/realisations/${project.slug}`);
    }, 820);
  };

  return (
    <article ref={articleRef} className={cn('project-tile', featured && 'project-tile--featured', className)}>
      <Link
        to={`/realisations/${project.slug}`}
        className="project-tile__link"
        data-cursor="Voir"
        aria-label={`Voir le projet ${project.title}`}
        onClick={openProject}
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
