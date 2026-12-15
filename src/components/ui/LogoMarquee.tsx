import { clientLogos } from '../../data/clients';
import { cn } from '../../utils/cn';
import './LogoMarquee.scss';

export function LogoMarquee() {
  const rows = [
    clientLogos.slice(0, 12),
    clientLogos.slice(12, 24),
    clientLogos.slice(24, 36)
  ];

  return (
    <div className="logo-marquee rows" role="region" aria-label="Logos de nos clients">
      {rows.map((row, rowIndex) => {
        const direction = rowIndex % 2 === 0 ? 'right' : 'left';
        return (
          <div
            className={`logo-marquee__row logo-marquee__row--${direction} row ${direction}`}
            key={rowIndex}
          >
            {[false, true].map((isDuplicate, groupIndex) => (
              <ul key={groupIndex} aria-hidden={isDuplicate || undefined}>
                {row.map((logo, index) => (
                  <li className="logo-marquee__item" key={`${logo.image}-${groupIndex}-${index}`}>
                    <img
                      src={logo.image}
                      alt={isDuplicate ? '' : logo.name}
                      title={logo.name}
                      className={cn(logo.opaque && 'opq')}
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        );
      })}
    </div>
  );
}
