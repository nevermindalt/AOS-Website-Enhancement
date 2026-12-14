import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { useDocTitle } from '../hooks/useDocTitle.js'

const POLES = [
  ['intuition', 'Intuition', 'Marketing & Créativité'], ['dimwawi', 'Dimwawi', 'Mariages & Événements Privés'],
  ['assistweb', 'Assistweb', 'Webdesign & Médias Sociaux'], ['technique', 'Tech & Logistique', 'Logistique événementielle'],
]
const AWARDS = [
  ['Meilleure Agence Conseil et Événementiel', '2020'], ['Meilleure Agence Conseil et Événementiel', '2019'], ['Fierté de la Décennie', 'As de la Communication 2017'], ['Best Campaign FCB Africa', '2016'],
  ['Best Campaign FCB Africa', '2015'], ['Grand Jury de la Publicité Africaine', '2009 – 2012 – 2015 – 2017'], ['Meilleure Publicité Africaine', 'Pige de la Pub 2014'], ['Meilleure Publicité Ivoirienne', '2010'],
]
const TEAM = [
  ['sandrine', 'Sandrine Roland', 'Directrice Associée'], ['christian', 'Christian H. Roland', 'Directeur Associé'],
  ['christelle', 'Christelle KOUAKOU epse YAO', 'Directeur Administratif et Financier'], ['bini', 'Bini Kouame', 'Directeur de Création'],
]
const VALUES = [
  ['Notre Vision', 'Être l’agence marketing de choix quand il s’agit de réussir en Afrique. Une agence dynamique et audacieuse avec les clients les plus loyaux, les plus satisfaits et les plus rentables sur le continent.'],
  ['Notre Mission', 'Révéler le potentiel de l’Afrique en mettant notre créativité et notre audace au service de la croissance de nos clients.'],
  ['Notre Devise', null],
]

export default function Agency() {
  const { t } = useI18n()
  useDocTitle('L’Agence – AOS Africa')
  return (
    <>
      <PageHero kicker="L’Agence" pos="center 30%" img="portraits.jpg"
        title={<>{t('Donner du pouvoir aux')} <em>{t('marques à travers l’Afrique')}</em></>}
        sub="Une agence de communication intégrée avant-gardiste, innovante, créative, rigoureuse et entièrement à votre service.">
        <Button to="#equipe">Découvrir notre équipe</Button>
      </PageHero>

      <Section>
        <div className="xeng">
          <div>
            <SectionHead eyebrow="Notre engagement" title={<>{t('Faire le lien entre les clients du monde entier et une')} <em>{t('expertise fiable.')}</em></>} />
          </div>
          <div className="xeng-c">
            <article className="glass num" data-r="up"><strong>1</strong><div><h3>{t('Engagement Qualitatif')}</h3><p>{t('Nous nous engageons à fournir des services de la plus haute qualité, de la conception à la réalisation, pour un impact qui perdure.')}</p></div></article>
            <article className="glass num" data-r="up" style={{ '--d': '100ms' }}><strong>2</strong><div><h3>{t('Solutions Innovantes')}</h3><p>{t('Explorez des solutions avant-gardistes conçues pour dépasser les normes, révélant de nouvelles possibilités pour votre marque.')}</p></div></article>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Nos Pôles" title={<>{t('Harmonie Créative,')} <em>{t('Excellence Opérationnelle')}</em></>}
          text="Explorez nos pôles spécialisés, chacun une pièce maîtresse de notre engagement envers l’innovation, la créativité et la réalisation d’expériences exceptionnelles." />
        <div className="xg4">
          {POLES.map(([k, n, d], i) => (
            <article key={k} className="glass xpole" data-r="up" style={{ '--d': `${i * 80}ms` }}>
              <img src={`/assets/img/pole-${k}.jpg`} alt={`${t('Logo')} ${n}`} loading="lazy" /><h3>{t(n)}</h3><p>{t(d)}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Distinctions" title={<>{t('Une Agence')} <em>{t('Primée')}</em></>} />
        <div className="xg4">
          {AWARDS.map(([a, b], i) => (
            <article key={i} className="glass xaward" data-r="up" style={{ '--d': `${(i % 4) * 80}ms` }}>
              <span className="xi"><Icon name="medal" /></span><h3>{t(a)}</h3><p>{t(b)}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="xsplit">
          <div>
            <SectionHead eyebrow="Nos Valeurs" title={<>{t('L’Engagement d’Excellence chez')} <em>AOS Africa</em></>} />
            <p className="dk-p" data-r="up" style={{ margin: '16px 0 26px' }}>{t('Notre valeur repose sur notre engagement à offrir l’excellence dans chaque aspect de notre travail. Nous croyons en la création d’un impact durable grâce à des solutions innovantes, des approches personnalisées et une recherche incessante de la qualité.')}</p>
            <div className="xacc" data-r="up">
              {VALUES.map(([q, a], i) => (
                <details name="valeurs" key={q} open={i === 0}>
                  <summary>{t(q)}</summary>
                  {a ? <p>{t(a)}</p> : <p className="notranslate">Unleashing Africa’s Potential.</p>}
                </details>
              ))}
            </div>
          </div>
          <figure className="rimg" data-r="up">
            <img src="/assets/img/equipe.jpg" alt={t('Équipe au travail')} loading="lazy" />
            <figcaption><h3>{t('Là où la Créativité Rencontre la Stratégie')}</h3><p>{t('Chez AOS Africa, nous avons créé un espace où la créativité se fond harmonieusement avec la stratégie.')}</p></figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <div className="xsplit rev">
          <div>
            <SectionHead eyebrow="Pourquoi nous choisir" title={<>{t('Une attention toute particulière à vos')} <em>{t('attentes et vos réalités')}</em></>}
              text="Choisir AOS Africa signifie opter pour une expérience exceptionnelle, une combinaison unique d’innovation, de qualité et de service personnalisé." />
            <div className="why2">
              <div className="glass" data-r="up"><span className="xi"><Icon name="medal" /></span><div><h3>{t('Excellence Créative')}</h3><p>{t('Notre équipe talentueuse excelle dans la création de solutions visuelles et conceptuelles qui captivent, inspirent et différencient nos clients sur le marché.')}</p></div></div>
              <div className="glass" data-r="up" style={{ '--d': '100ms' }}><span className="xi"><Icon name="star" /></span><div><h3>{t('Engagement envers l’Excellence')}</h3><p>{t('L’excellence est notre norme. Chaque projet est traité avec un dévouement inébranlable pour des résultats qui dépassent les attentes.')}</p></div></div>
            </div>
          </div>
          <figure className="rimg tall" data-r="up"><img src="/assets/img/collaboratrice.jpg" alt={t('Collaboratrice souriante')} loading="lazy" /></figure>
        </div>
      </Section>

      <Section id="equipe">
        <SectionHead center eyebrow="Découvrez notre équipe" title={<>{t('Nos dirigeants')} <em>{t('intrépides')}</em></>} />
        <div className="xg4">
          {TEAM.map(([k, n, r], i) => (
            <article key={k} className="glass member" data-r="up" style={{ '--d': `${i * 80}ms` }}>
              <figure><img src={`/assets/img/${k}.jpg`} alt={n} loading="lazy" /></figure>
              <h3 className="notranslate">{n}</h3><p>{t(r)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  )
}
