import { awards } from '../../data/awards';
import { team } from '../../data/team';
import { cn } from '../../utils/cn';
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

export function TeamAwardsSection({
  id = 'equipe',
  showAwards = true,
  showTeam = true,
  teamLimit,
  className
}: TeamAwardsSectionProps) {
  const visibleTeam = teamLimit ? team.slice(0, teamLimit) : team;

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

            <div className="awards-grid">
              {awards.map((award, index) => (
                <Reveal className="award-item" key={`${award.year}-${award.title}`} delay={index * 45}>
                  <span className="award-item__icon" aria-hidden="true">
                    <Icon name="award" size={18} />
                  </span>
                  <span className="award-item__year">{award.year}</span>
                  <p>{award.title}</p>
                </Reveal>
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

            <div className="team-grid">
              {visibleTeam.map((member, index) => (
                <Reveal key={member.name} delay={index * 60}>
                  <TeamCard member={member} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
