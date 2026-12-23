import { useEffect, useRef } from 'react';
import { awards } from '../../data/awards';
import { team } from '../../data/team';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { applyStairReveal } from '../../utils/stairReveal';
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

    // Awards: cards rise line by line (boustrophedon order) as each grid line
    // reaches the viewport. Reverses naturally on scroll up.
    const awardsGrid = awardsGridRef.current;
    if (awardsGrid) {
      const items = Array.from(awardsGrid.querySelectorAll<HTMLElement>('.award-item'));
      if (items.length) {
        applyStairReveal(awardsGrid, items, { startRatio: 0.94, endRatio: 0.56 });
      }
    }

    // Team: each portrait card slides in from the right, with a per-card delay
    // across the row. Reverses naturally on scroll up.
    const teamGrid = teamGridRef.current;
    if (teamGrid) {
      const items = Array.from(teamGrid.querySelectorAll<HTMLElement>('.team-grid__item'));
      const start = vh * 0.96;
      const end = vh * 0.42;
      const travel = Math.max(1, start - end);

      // Group cards by row (offsetTop is unaffected by the transform we apply)
      // so each row staggers left-to-right independently.
      const rows = new Map<number, HTMLElement[]>();
      items.forEach((item) => {
        const row = rows.get(item.offsetTop);
        if (row) row.push(item);
        else rows.set(item.offsetTop, [item]);
      });

      rows.forEach((row) => {
        row.sort((a, b) => a.offsetLeft - b.offsetLeft);
        row.forEach((item, column) => {
          const rect = item.getBoundingClientRect();
          const delay = Math.min(column * 110, travel * 0.55);
          const span = Math.max(1, travel - delay);
          const itemProgress = clamp01((start - delay - rect.top) / span);
          const eased = easeInOut(itemProgress);
          const x = (1 - eased) * (190 + column * 22);

          item.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
          item.style.opacity = (0.08 + 0.92 * eased).toFixed(3);
        });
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
              <span className="eyebrow">Distinctions</span>
              <h2 className="section-title">Une agence primée à l’échelle africaine</h2>
              <p className="section-subtitle">
                Depuis plus de quinze ans, notre travail est reconnu par les instances les plus
                exigeantes de la communication africaine.
              </p>
            </Reveal>

            <div className="awards-grid" ref={awardsGridRef}>
              {awards.map((award) => (
                <article className="award-item" key={`${award.year}-${award.title}`}>
                  <div className="award-item__head">
                    <span className="award-item__icon" aria-hidden="true">
                      <Icon name="award" size={18} />
                    </span>
                    <span className="award-item__year">{award.year}</span>
                  </div>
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
                <span className="eyebrow">Découvrez notre équipe</span>
                <h2 className="section-title">Nos dirigeants intrépides</h2>
              </Reveal>
              <Reveal delay={80} className="team-block__aside">
                <p className="section-subtitle">
                  « Il faut deux silex pour faire du feu. » Une équipe dirigeante complémentaire qui
                  allie vision stratégique, maîtrise financière et audace créative.
                </p>
                <Button to="/equipe" variant="gold" size="sm" icon="arrow-right" cursorLabel="Équipe">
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
