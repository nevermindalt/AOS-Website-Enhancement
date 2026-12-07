import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { usePageMeta } from '../hooks/usePageMeta';
import './NotFoundPage.scss';

export default function NotFoundPage() {
  usePageMeta(
    'Page introuvable',
    'La page demandée n’existe pas ou a été déplacée. Retrouvez l’accueil, les réalisations et le contact d’AOS Africa.'
  );

  return (
    <section className="not-found">
      <div className="not-found__glow" aria-hidden="true" />
      <div className="not-found__grid" aria-hidden="true" />
      <div className="container not-found__inner">
        <span className="not-found__code">404</span>
        <span className="eyebrow eyebrow--gold">Page introuvable</span>
        <h1>Cette page a changé de trajectoire.</h1>
        <p>
          La page que vous cherchez n’existe pas ou a été déplacée. Pas d’inquiétude : le reste du
          site vous attend.
        </p>
        <div className="not-found__actions">
          <Button to="/" variant="gold" icon="arrow-left" iconPosition="left" cursorLabel="Accueil">
            Retour à l’accueil
          </Button>
          <Button to="/realisations" variant="light" icon="arrow-right" cursorLabel="Portfolio">
            Voir les réalisations
          </Button>
        </div>
        <div className="not-found__links">
          <a href="tel:+2250171696935">
            <Icon name="phone" size={16} />
            +225 01 71 69 69 35
          </a>
          <a href="mailto:abidjan@aos.africa">
            <Icon name="mail" size={16} />
            abidjan@aos.africa
          </a>
        </div>
      </div>
    </section>
  );
}
