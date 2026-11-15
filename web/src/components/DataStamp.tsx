import { useState } from 'react'
import { Icon } from './Icon'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'
import { useZona } from '@/data/zona'

/** Zona + escala corta (~10 km, que despliega el aviso completo) + fecha del último dato + "dato de ejemplo". */
export function DataStamp({ zona, ultimoDato, esEjemplo = true }: { zona: string; ultimoDato: string; esEjemplo?: boolean }) {
  const { lang, t } = useI18n()
  const { zonaId, setZonaId, zonas } = useZona()
  const [abierto, setAbierto] = useState(false)
  // Intl no conoce quechua en todos los navegadores: se usa español
  const d = new Date(ultimoDato)
  const fecha = isNaN(d.getTime()) ? ultimoDato
    : new Intl.DateTimeFormat(lang === 'en' ? 'en' : 'es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d).replace(/\./g, '')
  return (
    <div className="flex flex-col text-ink-2">
      <p className="m-0 flex flex-wrap items-center gap-x-2">
        <Icon name="map" size="sm" />
        {zonas.length > 1 ? (
          <span className="relative inline-flex items-center font-bold text-ink">
            <select aria-label={t('zone.pick')} value={zonaId} onChange={(e) => setZonaId(e.target.value)} className="min-h-11 max-w-full cursor-pointer appearance-none rounded-r-1 bg-transparent py-0 pl-1 pr-6 text-base font-bold text-ink underline decoration-dotted underline-offset-4">
              {zonas.map((z) => <option key={z.id} value={z.id}>{z.nombre}</option>)}
            </select>
            <Icon name="chev" size="sm" className="pointer-events-none absolute right-1" />
          </span>
        ) : <b className="text-ink">{t('zone', { zona })}</b>}
        <button type="button" aria-expanded={abierto} aria-label={t('scale.more')} onClick={() => setAbierto(!abierto)}
          className="press inline-flex min-h-11 items-center rounded-r-1 bg-transparent px-1 font-bold text-ink-2 underline decoration-dotted underline-offset-4">
          <Tr k="scale.short" />
        </button>
        <span>
          {t('last', { fecha })}{' '}
          {esEjemplo && <span className="inline-flex min-h-7 items-center rounded-r-1 border border-dashed border-line bg-surface px-2 font-bold text-ink"><Tr k="ejemplo" /></span>}
        </span>
      </p>
      {abierto && <p className="fade-in m-0 pb-1 pl-6"><Tr k="scale" /></p>}
    </div>
  )
}
