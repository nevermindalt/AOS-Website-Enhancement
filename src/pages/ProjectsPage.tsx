import { useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { ProjectCard } from '../components/ui/ProjectCard';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { ClientsSection } from '../components/sections/ClientsSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { projectCategories, projects } from '../data/projects';
import { heroImages } from '../data/site';
import type { ProjectCategory } from '../types';
import { cn } from '../utils/cn';
import { usePageMeta } from '../hooks/usePageMeta';
import { ProjectShowcase } from '../components/sections/ProjectShowcase';
import './ProjectsPage.scss';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  usePageMeta(
    'Réalisations',
    'Découvrez les campagnes, identités visuelles et dispositifs événementiels réalisés par AOS Africa pour des marques et institutions en Afrique et à l’international.'
  );

  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio AOS Africa"
        title="Des idées qui laissent une empreinte."
        subtitle="Campagnes 360°, identités visuelles, dispositifs institutionnels et activations terrain : voici comment nous libérons le potentiel des marques."
        image={heroImages.agencySecondary}
        breadcrumb="Réalisations"
        actions={
          <Button to="/contact" variant="gold" icon="arrow-right" cursorLabel="Parlons">
            Imaginer votre prochain projet
          </Button>
        }
      />

      <ProjectShowcase />

      <section className="section projects-listing">
        <div className="container">
          <Reveal className="projects-toolbar">
            <div>
              <span className="eyebrow">Études de cas</span>
              <h2 className="section-title">Unleashing Africa’s <em>Potential</em></h2>
              <p className="body-text">
                Une sélection de projets qui illustrent notre capacité à conjuguer ancrage culturel,
                exigence stratégique et qualité d’exécution.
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

          <div className="projects-page-grid">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 45}>
                <ProjectCard
                  project={project}
                  featured={activeFilter === 'all' && Boolean(project.featured)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClientsSection compact />
      <CtaBanner
        eyebrow="Votre projet suivant"
        title="Et si votre marque était notre prochaine étude de cas ?"
        text="Racontez-nous votre ambition. Nous vous proposerons une première lecture stratégique et créative de votre enjeu."
        primaryLabel="Démarrer la conversation"
      />
    </>
  );
}
