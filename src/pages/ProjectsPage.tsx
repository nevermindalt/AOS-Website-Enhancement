import { useEffect, useRef, useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { ClientsSection } from '../components/sections/ClientsSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { ProjectShowcase } from '../components/sections/ProjectShowcase';
import { ProjectHeroSlider } from '../components/sections/ProjectHeroSlider';
import { projectCategories, projects } from '../data/projects';
import { heroImages } from '../data/site';
import type { ProjectCategory } from '../types';
import { cn } from '../utils/cn';
import { usePageMeta } from '../hooks/usePageMeta';
import './ProjectsPage.scss';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const gridRef = useRef<HTMLElement>(null);

  usePageMeta(
    'Réalisations',
    'Découvrez les campagnes, identités visuelles et dispositifs événementiels réalisés par AOS Africa pour des marques et institutions en Afrique et à l’international.'
  );

  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);
  const activeCategory = projectCategories.find((category) => category.id === activeFilter);

  // Re-evaluate the AfricaDots morph targets when a filter swaps visible projects.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeFilter]);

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

      <section className="projects-intro">
        <div className="container">
          <Reveal className="af-morph-card">
            <div className="af-morph-card__meta">
              <span className="af-morph-card__label">Études de cas</span>
              <h2 className="af-morph-card__title">
                Unleashing Africa’s <em>Potential</em>
              </h2>
              <p className="af-morph-card__text">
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
        </div>
      </section>

      <ProjectShowcase gridRef={gridRef} />

      <ProjectHeroSlider
        projects={visibleProjects}
        sliderRef={gridRef}
        activeCategoryLabel={
          activeFilter === 'all' ? 'Toutes les réalisations' : activeCategory?.label
        }
      />

      <ClientsSection compact plain />
      <CtaBanner
        eyebrow="Votre projet suivant"
        title="Et si votre marque était notre prochaine étude de cas ?"
        text="Racontez-nous votre ambition. Nous vous proposerons une première lecture stratégique et créative de votre enjeu."
        primaryLabel="Démarrer la conversation"
      />
    </>
  );
}
