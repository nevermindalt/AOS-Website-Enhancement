import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import social from '../data/social.json'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Pied de page : bloc arrondi (logo, réseaux, navigation, coordonnées). */
export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="footer">
      <div className="box">
        <div className="fgrid">
          <div className="fbrand">
            <img src="/assets/img/logo-blanc.png" alt="AOS Africa" width="134" height="95" />
            <p className="tag notranslate">Unleashing Africa’s Potential</p>
            <p className="about"><strong>AOS AFRICA</strong> {t('est la dénomination commerciale de CACE sarl (Compagnie Africaine de Communication et d’Événementiel).')}</p>
            <div className="social">
              {social.map((s) => (
                <a key={s.n} href={s.u} target="_blank" rel="noopener" aria-label={s.n}><Icon social={s} /></a>
              ))}
            </div>
          </div>
          <nav className="fnav" aria-label={t('Pied de page')}>
            <h4>{t('Navigation')}</h4>
            <ul>
              <li><Link to="/">{t('Accueil')}</Link></li>
              <li><Link to="/agence">{t('L’Agence')}</Link></li>
              <li><Link to="/agence#equipe">{t('Équipe')}</Link></li>
              <li><Link to="/metiers">{t('Métiers')}</Link></li>
              <li><Link to="/realisations">{t('Réalisations')}</Link></li>
              <li><Link to="/metiers#faq">{t('FAQ')}</Link></li>
              <li><a href="https://assistweb.africa/blog" target="_blank" rel="noopener">{t('Insights')}</a></li>
              <li><Link to="/contact">{t('Contact')}</Link></li>
            </ul>
          </nav>
          <div className="fcontact">
            <h4>{t('Nous trouver')}</h4>
            <ul>
              <li><Icon name="pin" /><span>Villa AOS, 276 Rue les Cassolettes, 00214,<br />Cocody, District d’Abidjan, Côte d’Ivoire</span></li>
              <li><Icon name="tel" /><span><a href="tel:+2252722591305">+225 27 22 59 13 05</a><br /><a href="tel:+2250171696935">+225 01 71 69 69 35</a></span></li>
              <li><Icon name="mail" /><span><a href="mailto:abidjan@aos.africa">abidjan@aos.africa</a></span></li>
              <li><Icon name="web" /><span><a href="http://www.aos.africa/">www.aos.africa</a></span></li>
            </ul>
          </div>
        </div>
        <p className="copy">{t('Copyright © 2024 AOS AFRICA By CACE Sarl, tous droits réservés.')}</p>
      </div>
    </footer>
  )
}
