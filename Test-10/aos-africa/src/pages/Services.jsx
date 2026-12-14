import Button from '../components/Button.jsx'
import Counter from '../components/Counter.jsx'
import Cta from '../components/Cta.jsx'
import OffersRing from '../components/OffersRing.jsx'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import SectionHead from '../components/SectionHead.jsx'
import offers from '../data/offers.json'
import faq from '../data/faq.json'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { STATS } from '../data/stats.js'
import { useDocTitle } from '../hooks/useDocTitle.js'


export default function Services() {
  const { t } = useI18n()
  useDocTitle('Métiers – AOS Africa')
  return (
    <>
      <PageHero kicker="Nos Métiers" className="cut" img="homme.webp"
        title={<>{t('Une expertise complète')} <em>{t('pour vos projets')}</em></>}
        sub="De la stratégie à l’exécution, nous vous accompagnons dans tous vos besoins en communication.">
        <Button to="/contact">Demander un devis</Button>
      </PageHero>

      <Section>
        <div className="xsplit">
          <figure className="rimg" data-r="up">
            <img src="/assets/img/equipe.jpg" alt={t('Équipe de l’agence')} loading="lazy" />
            <figcaption><h3>{t('Le client est roi… mais l’agence est conseil')}</h3><p>{t('Notre vrai métier, c’est de trouver les idées qui apportent des solutions à nos clients.')}</p></figcaption>
          </figure>
          <div>
            <SectionHead eyebrow="Nos Solutions" title={<>{t('Un mix d’expertises')} <em>360°</em></>} />
            <p className="dk-p" data-r="up" style={{ marginTop: 18 }}>{t('Notre vrai métier, c’est de trouver les idées qui apportent des solutions à nos clients. Nous maîtrisons tous les supports de communication et répondons à l’ensemble des problématiques que vous pourriez rencontrer : notoriété, fidélisation, acquisition, trade marketing, communautés.')}</p>
            <p className="dk-p" data-r="up" style={{ marginTop: 14 }}>{t('La force de l’agence réside dans sa capacité à créer un contact inédit et une mise en scène créative dans un territoire d’expression pertinent : lieux de vie, d’achat, de consommation, de loisirs et de travail.')}</p>
            <p className="dk-p" data-r="up" style={{ marginTop: 14 }}>{t('Une fusion stratégique et créative percutante, efficace, centrée consommateur/client/utilisateur. Un mix d’expertises 360° nous permettant de couvrir l’ensemble des problématiques média, hors-média et terrain.')}</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Nos Offres Uniques" title={<>{t('Un point d’entrée,')} <em>{t('360° de solutions')}</em></>} />
        <OffersRing offers={offers} />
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
          <div className="sh center">
            <div className="dk-eyebrow" data-r="up">{t('Notre Impact')}</div>
            <h2 className="dk-h2" data-r="up">{t('Un point d’entrée,')} <em>{t('360° de solutions')}</em></h2>
            <p className="dk-p" data-r="up">{t('Une expertise reconnue, des résultats concrets au service de vos ambitions.')}</p>
          </div>
          <div className="pst">
            {STATS.map(({ n, label: l }, i) => <div key={n} className="ps" data-r="up" style={{ '--d': `${i * 90}ms` }}><Counter value={n} /><span>{t(l)}</span></div>)}
          </div>
        </div>
      </section>

      <Section id="faq">
        <SectionHead center eyebrow="FAQ" title={<>{t('Foire Aux Questions –')} <em>AOS Africa</em></>}
          text="Si vous ne trouvez pas la réponse à votre question ici, n’hésitez pas à nous contacter directement." />
        <div className="faq2" data-r="up">
          {faq.map((col, c) => (
            <div key={c}>
              {col.map((f, i) => <details key={f.q} open={i === 0}><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}
            </div>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  )
}
