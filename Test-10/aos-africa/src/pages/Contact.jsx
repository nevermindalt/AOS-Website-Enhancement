import { useState } from 'react'
import Button from '../components/Button.jsx'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { useDocTitle } from '../hooks/useDocTitle.js'

export default function Contact() {
  const { t } = useI18n()
  const [msg, setMsg] = useState('')
  useDocTitle('Contact – AOS Africa')

  // En attendant le branchement serveur : ouvre la messagerie avec le message pré-rempli.
  // Pour envoyer vraiment : remplacer par un appel (fetch) vers l'API / le service d'envoi de l'agence.
  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = [...d].map(([k, v]) => `${k} : ${v}`).join('\n')
    location.href = `mailto:info@aos.africa?subject=${encodeURIComponent(d.get('Objet') || 'Contact depuis le site')}&body=${encodeURIComponent(body)}`
    setMsg('Votre messagerie s’ouvre pour envoyer le message.')
  }

  return (
    <>
      <PageHero kicker="Contact" img="collaboratrice.jpg" pos="center 25%"
        title={<>{t('Parlons de')} <em>{t('votre projet')}</em></>} sub="Commencez la conversation pour établir de bonnes relations et affaires.">
        <Button to="#message">Nous écrire</Button>
      </PageHero>

      <Section>
        <div className="xsplit">
          <div className="glass xcoord" data-r="up">
            <SectionHead eyebrow="Entrer en contact" title={<>{t('Nous sommes là')} <em>{t('pour vous.')}</em></>} />
            <h3>{t('SIÈGE – Abidjan')}</h3>
            <p>Villa AOS, 276 Rue les Cassolettes, 00214, Cocody<br />District d’Abidjan, Côte d’Ivoire<br /><a href="tel:+2252722591305">+225 27 22 59 13 05</a> | <a href="tel:+2250171696935">+225 01 71 69 69 35</a></p>
            <h3>Email</h3>
            <p><a href="mailto:abidjan@aos.africa">abidjan@aos.africa</a><br /><a href="mailto:ouagadougou@aos.africa">ouagadougou@aos.africa</a></p>
            <h3>AOS AFRICA ALL COUNTRIES</h3>
            <p><a href="mailto:info@aos.africa">info@aos.africa</a></p>
          </div>
          <iframe className="xmap" title={t('Carte – AOS Africa, Cocody')} loading="lazy"
            src="https://maps.google.com/maps?q=276%20Rue%20les%20Cassolettes%2C%20Cocody%2C%20Abidjan&z=15&output=embed" />
        </div>
      </Section>

      <Section id="message">
        <SectionHead center eyebrow="Envoyez-nous un message" title={<>{t('N’hésitez pas à nous')} <em>{t('contacter')}</em></>}
          text="Pour plus d’informations, écrivez-nous : nous revenons vers vous rapidement." />
        <form className="glass cform" data-r="up" onSubmit={submit}>
          <label>{t('Nom')}<input name="Nom" placeholder={t('Nom')} required /></label>
          <label>{t('Entreprise')}<input name="Entreprise" placeholder={t('Entreprise')} /></label>
          <label>{t('Téléphone')}<input name="Téléphone" type="tel" placeholder={t('Téléphone')} /></label>
          <label>Email<input name="Email" type="email" placeholder="Email" required /></label>
          <label className="full">{t('Objet')}<input name="Objet" placeholder={t('Objet')} /></label>
          <label className="full">{t('Message')}<textarea name="Message" placeholder={t('Message')} required /></label>
          <button className="btn full" type="submit">{t('Envoyer')} <Icon name="arrow" /></button>
          <p className="form-msg" role="status">{msg && t(msg)}</p>
        </form>
      </Section>
      <Cta label="Nous appeler" to="tel:+2252722591305" />
    </>
  )
}
