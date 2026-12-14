import { Link, Navigate, useParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Counter from '../components/Counter.jsx'
import Cta from '../components/Cta.jsx'
import Gallery from '../components/Gallery.jsx'
import Icon from '../components/Icon.jsx'
import Section from '../components/Section.jsx'
import SectionHead from '../components/SectionHead.jsx'
import projects from '../data/projects.json'
import steps from '../data/steps.json'
import results from '../data/results.json'
import { STATS } from '../data/stats.js'
import { Inline } from '../lib/inline.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { useDocTitle } from '../hooks/useDocTitle.js'

const strip = (h) => h.replace(/<[^>]+>/g, '')

/** Page d'une réalisation : bannière, description, galerie cliquable, étapes, résultats. Contenu : src/data/projects.json */
export default function Project() {
  const { slug } = useParams()
  const p = projects[slug]
  if (!p) return <Navigate to="/realisations" replace />
  return <ProjectView p={p} />
}

function ProjectView({ p }) {
  const { t } = useI18n()
  useDocTitle(`${p.title} – AOS Africa`)
  const side = p.side !== null && p.side < p.images.length ? p.images[p.side] : null
  const meta = [['Services', p.services], ['Client', p.client], ['Pays', p.pays], ['Année', p.year]].filter(([, v]) => v)

  return (
    <>
      <section className="xph">
        <img src={`/assets/img/${p.key}.jpg`} alt="" fetchpriority="high" />
        <div className="xph-in">
          <Link className="xph-back" to="/realisations"><Icon name="arrow" /><span>{t('Retour aux réalisations')}</span></Link>
          <span className="dk-eyebrow">{t(p.kick)}</span>
          <h1><Inline html={p.h1} t={t} /></h1>
          {meta.length > 0 && (
            <div className="xph-meta">
              {meta.map(([k, v]) => (
                <div key={k}><span>{t(k)}</span><b>{k === 'Client' || k === 'Année' ? strip(v) : t(strip(v))}</b></div>
              ))}
            </div>
          )}
        </div>
      </section>

      {p.desc.length > 0 && (
        <Section>
          <div className={'xdesc-wrap' + (side ? ' has-side' : '')}>
            <article className="xdesc" data-r="up">
              <h2>{t('Description du Projet :')}</h2>
              {p.desc.map((d, i) => <p key={i}>{t(d)}</p>)}
            </article>
            {side && <figure className="xside" data-r="up"><img src={side.l} alt="" width={side.w} height={side.h} loading="lazy" /></figure>}
          </div>
        </Section>
      )}

      <Section className="xgal-sec">
        <SectionHead center eyebrow="Galerie" title={<>{t('Le projet')} <em>{t('en images')}</em></>} text="Cliquez sur une image pour l’agrandir." />
        <Gallery images={p.images} />
      </Section>

      <Section>
        <SectionHead center eyebrow="Comment ça marche" title={t('Obtenez des résultats incroyables en 3 étapes !')} />
        <div className="xsteps">
          {steps.map(([a, b], i) => (
            <article key={a} className="xs" data-r="up" style={{ '--d': `${i * 90}ms` }}><h3>{t(a)}</h3><p>{t(b)}</p></article>
          ))}
        </div>
      </Section>

      <section className="pg-band">
        <div className="pg-band-in" data-r="up">
          <img src="/assets/img/portraits.jpg" alt="" loading="lazy" />
          <div className="pg-band-t">
            <h2>{t('AOS AFRICA est une source d’idées originales')} <em>{t('et de prestations de qualité')}</em></h2>
            <p>{t('Notre équipe met à votre service son expérience et ses idées novatrices afin de faire vivre à vos cibles des expériences cross-média exceptionnelles et impactantes.')}</p>
            <Button to="/contact">Commencez aujourd’hui</Button>
          </div>
        </div>
      </section>

      <section className="pg-stats">
        <div className="pg-stats-in">
          <div className="pst">
            {STATS.map(({ n, label }, i) => <div key={n} className="ps" data-r="up" style={{ '--d': `${i * 90}ms` }}><Counter value={n} /><span>{t(label)}</span></div>)}
          </div>
        </div>
      </section>

      <Section>
        <div className="xres">
          <div className="xres-l" data-r="up">
            <img src="/assets/img/logo-blanc.png" alt="AOS Africa" width="134" height="95" />
            <div className="xbadge"><small>{t('Augmentation de notoriété')}</small><b className="notranslate">61%</b></div>
          </div>
          <div className="xres-r" data-r="up">
            <div className="dk-eyebrow">{t('Nos résultats')}</div>
            <h2>{t('Nous vous démarquons de la concurrence')}</h2>
            {results.map((r, i) => <p key={i}>{t(r)}</p>)}
          </div>
        </div>
      </Section>
      <Cta />
    </>
  )
}
