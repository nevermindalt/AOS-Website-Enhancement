import { Link } from 'react-router-dom';
import { footerColumns, site, socialLinks } from '../../data/site';
import { Icon } from '../ui/Icon';
import './Footer.scss';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src={site.logos.full}
            alt="AOS Africa - Unleashing Africa’s Potential"
            className="footer-brand__logo footer-brand__logo--dark"
            loading="lazy"
          />
          <img
            src={site.logos.mark}
            alt="AOS Africa"
            className="footer-brand__logo footer-brand__logo--light"
            loading="lazy"
          />
          <p className="footer-brand__legal">
            <strong>AOS AFRICA</strong> est la dénomination commerciale de <strong>CACE Sarl</strong>{' '}
            (Compagnie Africaine de Communication et d’Événementiel) - {site.address.line1},{' '}
            {site.address.line2.replace('00214, ', '00214 ')}, {site.address.line3}.
          </p>
          <div className="social-links" aria-label="Réseaux sociaux AOS Africa">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-col footer-col--contact">
          <h2>Contact Direct</h2>
          <ul>
            {site.phoneHrefs.map((href, index) => (
              <li key={href}>
                <a href={href}>{site.phones[index]}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>
            </li>
            <li>
              <a href={site.url} target="_blank" rel="noopener noreferrer">
                www.aos.africa
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Copyright &copy; {year} AOS AFRICA By CACE Sarl - Tous droits réservés.
        </p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
