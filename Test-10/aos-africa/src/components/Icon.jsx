import icons from '../data/icons.json'

const EXTRA = {
  arrow: { b: '<path d="M4 12h16M14 6l6 6-6 6"/>' },
  play: { b: '<path d="M8 5l12 7-12 7z"/>', f: true },
  pin: { b: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>' },
  tel: { b: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>' },
  mail: { b: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>' },
  web: { b: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
  moon: { b: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>' },
  sun: { b: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>' },
}

/** Icône SVG du site (24×24, couleur = currentColor). Ex : <Icon name="idea" /> */
export default function Icon({ name, social, className, ...rest }) {
  const d = social || EXTRA[name] || icons[name]
  if (!d) return null
  const fill = d.f
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...(fill
        ? { fill: 'currentColor' }
        : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' })}
      {...rest}
      dangerouslySetInnerHTML={{ __html: d.b }}
    />
  )
}
