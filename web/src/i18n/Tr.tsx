import { useI18n } from './context'
import { hasOwn, type Params } from './index'

/** Texto visible traducido. En quechua marca "por validar": traducción propia (punteado) o caída a español (lang="es"). */
export function Tr({ k, p }: { k: string; p?: Params }) {
  const { lang, t, tx } = useI18n()
  const { text, fallback } = tx(k, p)
  if (lang === 'qu' && fallback) return <span lang="es" title={t('qu.porValidar')}>{text}</span>
  if (lang === 'qu' && hasOwn('qu', k))
    return <span lang="qu" title={t('qu.porValidar')} className="border-b-2 border-dotted border-current">{text}</span>
  return <>{text}</>
}
