import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Fenêtre « Vidéo de présentation » (à brancher sur la vidéo de l'agence : remplacer le <p> par un <video> ou un <iframe>). */
export default function VideoDialog({ open, onClose }) {
  const ref = useRef(null)
  const { t } = useI18n()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} onClose={onClose}>
      <h3>{t('Vidéo de présentation')}</h3>
      <p>{t('La vidéo de l’agence sera ajoutée ici.')}</p>
      <button onClick={onClose}>{t('Fermer')}</button>
    </dialog>
  )
}
