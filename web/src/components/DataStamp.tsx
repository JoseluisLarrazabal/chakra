import { Icon } from './Icon'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'
import { useZona } from '@/data/zona'

/** Zona + escala (~10 km) + fecha del último dato + "dato de ejemplo". */
export function DataStamp({ zona, ultimoDato, esEjemplo = true }: { zona: string; ultimoDato: string; esEjemplo?: boolean }) {
  const { lang, t } = useI18n()
  const { zonaId, setZonaId, zonas } = useZona()
  // Intl no conoce quechua en todos los navegadores: se usa español
  const d = new Date(ultimoDato)
  const fecha = isNaN(d.getTime()) ? ultimoDato
    : new Intl.DateTimeFormat(lang === 'en' ? 'en' : 'es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d).replace(/\./g, '')
  return (
    <div className="flex flex-col gap-1 text-ink-2">
      <div className="flex items-start gap-2">
        <Icon name="map" size="sm" className="mt-1" />
        <span>
          {zonas.length > 1 ? (
            <label className="mr-2 inline-flex flex-wrap items-center gap-2 font-bold text-ink">
              {t('zone.pick')}
              <select value={zonaId} onChange={(e) => setZonaId(e.target.value)} className="min-h-11 max-w-full rounded-r-1 border-2 border-line bg-surface px-3 text-base font-bold text-ink">
                {zonas.map((z) => <option key={z.id} value={z.id}>{z.nombre}</option>)}
              </select>
            </label>
          ) : <><b className="text-ink">{t('zone', { zona })}</b>.</>}{' '}
          <Tr k="scale" />
        </span>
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
