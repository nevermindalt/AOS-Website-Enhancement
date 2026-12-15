import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { ProjectCard } from '../components/ui/ProjectCard';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { Lightbox } from '../components/ui/Lightbox';
import { CtaBanner } from '../components/sections/CtaBanner';
import { getProjectBySlug, projects } from '../data/projects';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';
import './ProjectDetailPage.scss';

export default function ProjectDetailPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  usePageMeta(project?.title ?? 'Projet introuvable', project?.excerpt);

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const relatedProjects = projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <article className="project-detail">
      <PageHero
        eyebrow={`${project.service} — ${project.year}`}
        title={project.title}
        subtitle={project.excerpt}
        image={project.image}
        breadcrumb="Réalisations"
      >
        <div className="project-hero-meta">
          <span>
            <small>Client</small>
            {project.client}
          </span>
          <span>
            <small>Marché</small>
            {project.country}
          </span>
          <span>
            <small>Année</small>
            {project.year}
          </span>
        </div>
      </PageHero>

      <section className="section project-detail__body" id="project-content">
        <div className="container project-detail__grid">
          <div className="project-detail__main">
            <div className="project-facts">
              <div>
                <span>Client</span>
                <strong>{project.client}</strong>
              </div>
              <div>
                <span>Expertise</span>
                <strong>{project.service}</strong>
              </div>
              <div>
                <span>Marché</span>
                <strong>{project.country}</strong>
              </div>
              <div>
                <span>Année</span>
                <strong>{project.year}</strong>
              </div>
            </div>

            <div className="project-narrative">
              <span className="eyebrow">L’histoire du projet</span>
              {project.description.map((paragraph, index) => (
                <p className={index === 0 ? 'project-narrative__lead' : undefined} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            {project.gallery.length > 0 && (
              <div className="project-gallery">
                {project.gallery.map((image, index) => (
                  <Reveal className="project-gallery__item" delay={index * 70} key={image}>
                    <button
                      type="button"
                      className="project-gallery__open"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Ouvrir ${project.title}, visuel ${index + 1}`}
                    >
                      <img src={image} alt={`${project.title} — visuel ${index + 1}`} loading="lazy" />
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          <aside className="project-detail__aside">
            <div className="project-side-card">
              <span className="eyebrow">Un projet similaire ?</span>
              <h2>Parlons de votre ambition.</h2>
              <p>
                Nous vous aidons à cadrer le besoin, à choisir le bon dispositif et à construire une
                réponse créative qui produit des résultats.
              </p>
              <Button to="/contact" variant="gold" icon="arrow-right" fullWidth cursorLabel="Parlons">
                Démarrer un projet
              </Button>
              <a className="project-side-card__phone" href={site.phoneHrefs[1]}>
                <Icon name="phone" size={15} />
                {site.phones[1]}
              </a>
            </div>

            {nextProject && (
              <Link to={`/realisations/${nextProject.slug}`} className="project-next">
                <span>Projet suivant</span>
                <strong>{nextProject.title}</strong>
                <span className="project-next__arrow" aria-hidden="true">
                  <Icon name="arrow-right" size={18} />
                </span>
              </Link>
            )}

            <Link to="/realisations" className="project-back">
              <Icon name="arrow-left" size={16} />
              Toutes les réalisations
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--surface project-related">
        <div className="container">
          <div className="project-related__header">
            <div>
              <span className="eyebrow">À découvrir aussi</span>
              <h2 className="section-title">D’autres projets qui nous ressemblent</h2>
            </div>
            <Button to="/realisations" variant="ghost" icon="arrow-right" cursorLabel="Portfolio">
              Voir tout le portfolio
            </Button>
          </div>

          <div className="project-related__grid">
            {relatedProjects.map((item, index) => (
              <Reveal key={item.id} delay={index * 60}>
                <ProjectCard project={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={project.gallery}
          initialIndex={lightboxIndex}
          title={project.title}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      <CtaBanner
        eyebrow="Consultation gratuite"
        title="Votre marque mérite une exécution à la hauteur de son ambition."
        text="Échangeons sur vos objectifs, votre calendrier et les expertises à mobiliser pour votre prochain projet."
        primaryLabel="Prendre contact"
      />
    </article>
  );
}
