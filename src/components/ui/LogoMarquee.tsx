import { clientLogos } from '../../data/clients';
import './LogoMarquee.scss';

export function LogoMarquee() {
  const items = [...clientLogos, ...clientLogos];

  return (
    <div className="logo-marquee" role="region" aria-label="Logos de nos clients">
      <div className="logo-marquee__track">
        {items.map((logo, index) => (
          <div className="logo-marquee__item" key={`${logo.image}-${index}`}>
            <img src={logo.image} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
