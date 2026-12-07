import { Fragment } from 'react';
import './DisciplineRibbon.scss';

const disciplines = [
  'Conseils & Stratégie',
  'Identité Visuelle & Branding',
  'Campagnes 360°',
  'Production Audiovisuelle',
  'Marketing Digital',
  'Événementiel Corporate',
  'Media Coaching'
];

export function DisciplineRibbon() {
  const items = [...disciplines, ...disciplines];

  return (
    <div className="discipline-ribbon" aria-hidden="true">
      <div className="discipline-ribbon__track">
        {items.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span>{item}</span>
            <span className="sep">◆</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
