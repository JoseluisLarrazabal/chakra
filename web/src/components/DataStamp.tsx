import { Icon } from './Icon'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

/** Zona + escala (~10 km) + fecha del último dato + "dato de ejemplo". */
export function DataStamp({ zona, ultimoDato, esEjemplo = true }: { zona: string; ultimoDato: string; esEjemplo?: boolean }) {
  const { lang, t } = useI18n()
  // Intl no conoce quechua en todos los navegadores: se usa español
  const d = new Date(ultimoDato)
  const fecha = isNaN(d.getTime()) ? ultimoDato
    : new Intl.DateTimeFormat(lang === 'en' ? 'en' : 'es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d).replace(/\./g, '')
  return (
    <div className="flex flex-col gap-1 text-ink-2">
      <div className="flex items-start gap-2">
        <Icon name="map" size="sm" className="mt-1" />
        <span><b className="text-ink">{t('zone', { zona })}</b>. <Tr k="scale" /></span>
      </div>
      <div className="flex items-start gap-2">
        <Icon name="cal" size="sm" className="mt-1" />
        <span>
          {t('last', { fecha })}{' '}
          {esEjemplo && <span className="inline-flex min-h-7 items-center rounded-r-1 border-2 border-dashed border-line bg-surface px-2 font-bold text-ink"><Tr k="ejemplo" /></span>}
        </span>
      </div>
    </div>
  )
}
