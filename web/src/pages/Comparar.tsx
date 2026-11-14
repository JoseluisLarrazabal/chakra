import { useMemo, useState } from 'react'
import data from '@/fixtures/estrategias.json'
import { ordenarPorPosicion } from '@/lib/estrategias'
import type { RespuestaEstrategias, TipoAnio } from '@/types'
import { DataStamp } from '@/components/DataStamp'
import { StrategyCard } from '@/components/StrategyCard'
import { YearTypeToggle } from '@/components/YearTypeToggle'
import { Tr } from '@/i18n/Tr'

const resp = data as RespuestaEstrategias

export function Comparar() {
  const [anio, setAnio] = useState<TipoAnio>('seco')
  const cards = useMemo(() => ordenarPorPosicion(resp.estrategias), [])
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.cmp" /></h1>
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />
      <p className="m-0 sr-only"><Tr k="prio" /></p>
      <ul className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {resp.prioridades.map((p, i) => (
          <li key={p} className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-3 font-medium">
            <b aria-hidden="true" className="inline-grid h-[22px] w-[22px] place-items-center rounded-full bg-ink text-white">{i + 1}</b>
            <Tr k={`prio.${p}`} />
          </li>
        ))}
      </ul>
      <YearTypeToggle value={anio} onChange={setAnio} />
      {cards.map((e) => <StrategyCard key={e.id} estrategia={e} anio={anio} total={resp.estrategias.length} defaultOpen={e.posicion === 1} />)}
    </>
  )
}
