import type { TeamMember } from '../../types';
import './TeamCard.scss';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="team-card" data-cursor="Équipe">
      <div className="team-card__photo">
        <img src={member.image} alt={`Portrait de ${member.name}`} loading="lazy" />
      </div>
      <div className="team-card__info">
        <h3>{member.name}</h3>
        <p>{member.role}</p>
      </div>
    </article>
  );
}
