import { Link } from 'react-router-dom'
import AfricaMap from '../components/AfricaMap.jsx'
import Brands from '../components/Brands.jsx'
import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import projects from '../data/projects.json'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { useDocTitle } from '../hooks/useDocTitle.js'

const LIST = ['roch', 'terresiliente', 'fer', 'nivea', 'yoomee', 'afera', 'laposte', 'pavillon']

export default function Works() {
  const { t } = useI18n()
  useDocTitle('Réalisations – AOS Africa')
  return (
    <>
      <PageHero kicker="Nos Réalisations" img="fer.jpg" pos="center 40%"
        title={<>{t('Des projets')} <em>{t('qui inspirent')}</em></>} sub="Révéler le potentiel de l’Afrique.">
        <Button to="/contact">Parler de votre projet</Button>
      </PageHero>

      <section className="dk-sec globe-sec">
        <div className="dk-box">
          <SectionHead center eyebrow="Nos Réalisations" title={<>Unleashing Africa’s <em>Potential</em></>}
            text="Nous croyons fermement en la puissance transformative de l’innovation et de la créativité. Notre vision consiste à libérer cette puissance pour créer des solutions novatrices, repousser les limites et inspirer un changement significatif." />
        </div>
        <AfricaMap />
        <div className="dk-box">
          <ul className="glist">
            {LIST.map((k) => (
              <li key={k}>
                <Link to={`/realisations/${k}`}><img src={`/assets/img/ring/${k}-s.jpg`} alt="" loading="lazy" /><span>{t(projects[k].title)}</span><Icon name="arrow" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Brands />
      <Cta />
    </>
  )
}
