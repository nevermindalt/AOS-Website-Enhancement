import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Bouton principal (brun / sable selon le thème). `to` : route interne, ancre (#id), tel:, mailto: ou lien externe. */
export default function Button({ to, children, className = '', ...rest }) {
  const { t } = useI18n()
  const label = typeof children === 'string' ? t(children) : children
  const cls = `btn ${className}`.trim()
  const inner = (<>{label} <Icon name="arrow" /></>)
  if (/^(#|tel:|mailto:|https?:)/.test(to)) return <a className={cls} href={to} {...rest}>{inner}</a>
  return <Link className={cls} to={to} {...rest}>{inner}</Link>
}
