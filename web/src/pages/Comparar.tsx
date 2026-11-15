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
  const [primera, ...otras] = useMemo(() => ordenarPorPosicion(resp.estrategias), [resp])
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.cmp" /></h1>
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />
      <YearTypeToggle value={anio} onChange={(v) => { setAnio(v); setAviso(v) }} />
      <div aria-live="polite" className="sr-only">{aviso && t('year.changed', { tipo: t(`anio.${aviso}`) })}</div>
      {primera && <StrategyCard estrategia={primera} anio={anio} prioridades={resp.prioridades} />}
      {otras.length > 0 && (
        <>
          <p className="m-0 mt-2 font-bold text-ink-2"><Tr k="cmp.otras" /></p>
          <div className="flex flex-col gap-2">
            {otras.map((e) => <StrategyCard key={e.id} estrategia={e} anio={anio} variante="compacta" />)}
          </div>
        </>
      )}
    </>
  )
}
