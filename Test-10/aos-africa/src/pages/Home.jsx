import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Button from '../components/Button.jsx'
import Counter from '../components/Counter.jsx'
import Brands from '../components/Brands.jsx'
import Cta from '../components/Cta.jsx'
import ProjectRing from '../components/ProjectRing.jsx'
import VideoDialog from '../components/VideoDialog.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { STATS } from '../data/stats.js'
import { useDocTitle } from '../hooks/useDocTitle.js'

const EXPERTISES = [
  { icon: 'idea', title: 'Conseils et Stratégie', text: 'Des idées percutantes pour un impact durable.' },
  { icon: 'pen', title: 'Identité visuelle et graphique', text: 'Une image forte, une marque qui se démarque.' },
  { icon: 'video', title: 'Multimédia', text: 'Créez, communiquez, inspirez.' },
  { icon: 'screen', title: 'Tech & Logistique', text: 'Des solutions digitales et événementielles.' },
]
/** Formes (clip-path) de la grande image de l'accueil. */
function ShapeDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="shp" clipPathUnits="objectBoundingBox"><path d="M.36,0 L.97,0 Q1,0 .99,.045 L.69,.95 Q.68,1 .64,1 L.03,1 Q0,1 .01,.955 L.31,.05 Q.32,0 .36,0Z" /></clipPath>
        <clipPath id="shp2" clipPathUnits="objectBoundingBox"><path d="M.64,0 L.03,0 Q0,0 .01,.045 L.31,.95 Q.32,1 .36,1 L.97,1 Q1,1 .99,.955 L.69,.05 Q.68,0 .64,0Z" /></clipPath>
      </defs>
    </svg>
  )
}

export default function Home() {
  const { t } = useI18n()
  const [video, setVideo] = useState(false)
  useDocTitle('AOS Africa – Expériences de marque')

  return (
    <>
      <ShapeDefs />
      <section className="dk-hero">
        <div className="dk-hero-txt">
          <h1>{t('Révolutionner les')} <em>{t('Expériences de Marque')}</em> {t('avec des Solutions de Pointe')}</h1>
          <p className="dk-lead">{t('AOS AFRICA est une agence de communication intégrée avant-gardiste, innovante, créative, rigoureuse et entièrement à votre service.')}</p>
          <div className="dk-actions">
            <Button to="/agence">Découvrir l’agence</Button>
            <button className="dk-play" onClick={() => setVideo(true)}><i><Icon name="play" /></i>{t('Voir la vidéo')}</button>
          </div>
        </div>
        <div className="dk-shape"><img fetchpriority="high" width="2320" height="1506" src="/assets/img/hero2.jpg" alt={t('Femme portant un foulard en wax, regard tourné vers l’avenir')} /></div>
      </section>
      <VideoDialog open={video} onClose={() => setVideo(false)} />

      <section className="dk-sec" id="expertises">
        <div className="dk-box">
          <div className="dk-head">
            <div>
              <div className="dk-eyebrow" data-r="up">{t('Nos métiers')}</div>
              <h2 className="dk-h2" data-r="up">{t('Une expertise complète')} <br />{t('pour vos')} <em>{t('projets')}</em></h2>
            </div>
            <div className="dk-side" data-r="up">
              <p>{t('De la stratégie à l’exécution, nous vous accompagnons dans tous vos besoins en communication.')}</p>
              <Link className="dk-link" to="/metiers">{t('Voir tous nos métiers')} <Icon name="arrow" /></Link>
            </div>
          </div>
          <div className="xgrid">
            {EXPERTISES.map((e, i) => (
              <Link key={e.title} className="xc" to="/metiers" data-r="up" style={{ '--d': `${i * 80}ms` }}>
                <span className="xi"><Icon name={e.icon} /></span>
                <h3>{t(e.title)}</h3>
                <p>{t(e.text)}</p>
                <span className="go"><Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="dk-sec dk-work" id="realisations">
        <div className="dk-box">
          <div className="dk-head">
            <div>
              <div className="dk-eyebrow" data-r="up">{t('Nos réalisations')}</div>
              <h2 className="dk-h2" data-r="up">{t('Des projets qui')} <br />{t('inspirent')} <em>{t('vraiment')}</em></h2>
            </div>
            <div className="dk-side" data-r="up">
              <p>{t('Passez la souris sur un projet pour le voir en couleur, cliquez pour l’ouvrir.')}</p>
              <Link className="dk-link" to="/realisations">{t('Voir toutes les réalisations')} <Icon name="arrow" /></Link>
            </div>
          </div>
        </div>
        <ProjectRing />
      </section>

      <section className="dk-sec dk-about" id="impact">
        <div className="dk-box dk-about-g">
          <div className="dk-team" data-r="up"><div className="dk-team-img"><img src="/assets/img/equipe.jpg" alt={t('Une partie de l’équipe AOS Africa au travail')} loading="lazy" /></div></div>
          <div className="dk-about-t">
            <div className="dk-eyebrow" data-r="up">{t('Notre impact')}</div>
            <h2 className="dk-h2" data-r="up">{t('Un point d’entrée,')} <br /><em>{t('360° de solutions')}</em></h2>
            <p className="dk-p" data-r="up">{t('Une expertise reconnue, des résultats concrets au service de vos ambitions.')}</p>
            <div data-r="up"><Button to="/realisations">Découvrir nos réalisations</Button></div>
          </div>
          <div className="xstats">
            {STATS.map((s, i) => (
              <div key={s.n} className="xs" data-r="up" style={{ '--d': `${i * 90}ms` }}>
                <span className="xi"><Icon name={s.icon} /></span>
                <div><Counter value={s.n} /><span>{t(s.label)}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Brands />
      <Cta />
    </>
  )
}
