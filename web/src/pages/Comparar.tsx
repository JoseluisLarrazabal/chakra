import { useMemo, useState } from 'react'
import { useZona } from '@/data/zona'
import { cargarEstrategias } from '@/data'
import { ordenarPorPosicion } from '@/lib/estrategias'
import type { TipoAnio } from '@/types'
import { DataStamp } from '@/components/DataStamp'
import { StrategyCard } from '@/components/StrategyCard'
import { YearTypeToggle } from '@/components/YearTypeToggle'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

export function Comparar() {
  const [anio, setAnio] = useState<TipoAnio>('seco')
  const [aviso, setAviso] = useState<TipoAnio | null>(null)
  const { t } = useI18n()
  const resp = cargarEstrategias(useZona().zonaId)
  const cards = useMemo(() => ordenarPorPosicion(resp.estrategias), [resp])
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.cmp" /></h1>
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />
      <p className="m-0 font-bold"><Tr k="prio" /></p>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {resp.prioridades.map((p, i) => (
          <li key={p} className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-3 font-medium">
            <b aria-hidden="true" className="inline-grid h-[22px] w-[22px] place-items-center rounded-full bg-ink text-white">{i + 1}</b>
            <Tr k={`prio.${p}`} />
          </li>
        ))}
      </ol>
      <YearTypeToggle value={anio} onChange={(v) => { setAnio(v); setAviso(v) }} />
      <div aria-live="polite" className="sr-only">{aviso && t('year.changed', { tipo: t(`anio.${aviso}`) })}</div>
      {cards.map((e) => <StrategyCard key={e.id} estrategia={e} anio={anio} total={resp.estrategias.length} defaultOpen={e.posicion === 1} />)}
    </>
  )
}
