import { useEffect, useRef } from 'react';
import { awards } from '../../data/awards';
import { team } from '../../data/team';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TeamCard } from '../ui/TeamCard';
import './TeamAwardsSection.scss';

interface TeamAwardsSectionProps {
  id?: string;
  showAwards?: boolean;
  showTeam?: boolean;
  teamLimit?: number;
  className?: string;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (value: number) => value * value * (3 - 2 * value);

export function TeamAwardsSection({
  id = 'equipe',
  showAwards = true,
  showTeam = true,
  teamLimit,
  className
}: TeamAwardsSectionProps) {
  const visibleTeam = teamLimit ? team.slice(0, teamLimit) : team;
  const awardsGridRef = useRef<HTMLDivElement>(null);
  const teamGridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const vh = window.innerHeight;

    // Awards: cards begin as a rotated, stacked pile and align as the grid
    // rises through the viewport. Reverses naturally on scroll up.
    const awardsGrid = awardsGridRef.current;
    if (awardsGrid) {
      const items = Array.from(awardsGrid.querySelectorAll<HTMLElement>('.award-item'));
      items.forEach((item) => {
        item.style.transform = '';
        item.style.opacity = '';
      });

      if (items.length) {
        const gridRect = awardsGrid.getBoundingClientRect();
        const start = vh * 0.94;
        const end = vh * 0.42;
        const progress = clamp01((start - gridRect.top) / Math.max(1, start - end));
        const stagger = 0.065;
        const denom = Math.max(0.15, 1 - (items.length - 1) * stagger);

        const centers = items.map((item) => {
          const rect = item.getBoundingClientRect();
          return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        });

        const gridCx = gridRect.left + gridRect.width / 2;
        const gridCy = gridRect.top + gridRect.height / 2;

        items.forEach((item, index) => {
          const itemProgress = clamp01((progress - index * stagger) / denom);
          const eased = easeInOut(itemProgress);
          const center = centers[index];
          const stackX = gridCx - center.x;
          const stackY = gridCy - center.y;
          const jitterX = Math.sin(index * 1.7) * 16;
          const jitterY = Math.cos(index * 1.3) * 12;
          const rotation = (index % 2 === 0 ? -1 : 1) * (6 + ((index * 5) % 11));

          const x = (stackX + jitterX) * (1 - eased);
          const y = (stackY + jitterY) * (1 - eased);
          const angle = rotation * (1 - eased);
          const scale = 0.9 + 0.1 * eased;

          item.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          item.style.opacity = (0.4 + 0.6 * eased).toFixed(3);
        });
      }
    }

    // Team: each portrait card slides in from the left, reversing on scroll up.
    const teamGrid = teamGridRef.current;
    if (teamGrid) {
      const items = Array.from(teamGrid.querySelectorAll<HTMLElement>('.team-grid__item'));
      items.forEach((item) => {
        item.style.transform = '';
        item.style.opacity = '';
      });

      const gridRect = teamGrid.getBoundingClientRect();
      const start = vh * 0.96;
      const end = vh * 0.42;
      const progress = clamp01((start - gridRect.top) / Math.max(1, start - end));
      const stagger = 0.075;
      const denom = Math.max(0.15, 1 - (items.length - 1) * stagger);

      items.forEach((item, index) => {
        const itemProgress = clamp01((progress - index * stagger) / denom);
        const eased = easeInOut(itemProgress);
        const x = (1 - eased) * (190 + (index % 5) * 18);

        item.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        item.style.opacity = (0.1 + 0.9 * eased).toFixed(3);
      });
    }
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    const selector = '.award-item, .team-grid__item';
    document.querySelectorAll<HTMLElement>(selector).forEach((item) => {
      item.style.transform = '';
      item.style.opacity = '';
    });
  }, [prefersReducedMotion]);

  return (
    <section id={id} className={cn('section section--espresso team-awards-section', className)}>
      <div className="container">
        {showAwards && (
          <div className="awards-block">
            <Reveal className="awards-header">
              <span className="eyebrow eyebrow--gold">Distinctions</span>
              <h2 className="section-title section-title--white">Une agence primée à l’échelle africaine</h2>
              <p className="section-subtitle section-subtitle--light">
                Depuis plus de quinze ans, notre travail est reconnu par les instances les plus
                exigeantes de la communication africaine.
              </p>
            </Reveal>

            <div className="awards-grid" ref={awardsGridRef}>
              {awards.map((award) => (
                <article className="award-item" key={`${award.year}-${award.title}`}>
                  <span className="award-item__icon" aria-hidden="true">
                    <Icon name="award" size={18} />
                  </span>
                  <span className="award-item__year">{award.year}</span>
                  <p>{award.title}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {showTeam && (
          <div className="team-block">
            <div className="team-block__header">
              <Reveal>
                <span className="eyebrow eyebrow--gold">Découvrez notre équipe</span>
                <h2 className="section-title section-title--white">Nos dirigeants intrépides</h2>
              </Reveal>
              <Reveal delay={80} className="team-block__aside">
                <p className="section-subtitle section-subtitle--light">
                  « Il faut deux silex pour faire du feu. » Une équipe dirigeante complémentaire qui
                  allie vision stratégique, maîtrise financière et audace créative.
                </p>
                <Button to="/equipe" variant="light" size="sm" icon="arrow-right" cursorLabel="Équipe">
                  Toute l’équipe
                </Button>
              </Reveal>
            </div>

            <div className="team-grid" ref={teamGridRef}>
              {visibleTeam.map((member) => (
                <div className="team-grid__item" key={member.name}>
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
