import { useState } from 'react'
import { useZona } from '@/data/zona'
import { cargarEstrategias } from '@/data'
import { MESES_ANIO, rangosDeMeses, segmentosAnio, tramosSembrados } from '@/lib/calendario'
import type { Estrategia } from '@/types'
import { DataStamp } from '@/components/DataStamp'
import { Icon, type IconName } from '@/components/Icon'
import { RiskBadge } from '@/components/RiskBadge'
import { Plegable } from '@/components/Plegable'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

/** Franja de riesgo: icono en su primer mes, patrón en todo el tramo. Decorativa (la lista cubre el dato). */
function Franja({ col, fila, largo, clase, icono }: { col: number; fila: number; largo: number; clase: string; icono: IconName }) {
  return (
    <div className={`cal-rail ${clase} rounded-r-1`} style={{ gridColumn: col, gridRow: `${fila + 2} / span ${largo}` }}>
      <span className="m-0.5 inline-grid h-5 w-5 place-items-center rounded-r-1 bg-surface text-ink"><Icon name={icono} size="sm" /></span>
    </div>
  )
}

function Rotacion({ e }: { e: Estrategia }) {
  const { t } = useI18n()
  const segs = segmentosAnio(e.cultivos)
  const nombres = [...new Set(e.cultivos.filter((c) => c.cultivo !== 'sin_cultivo').map((c) => t(`cultivo.${c.cultivo}`)))].join(' + ')
  const meses = (xs: number[]) => MESES_ANIO.filter((m) => xs.includes(m)).map((m) => t(`mes.${m}`)).join(', ')
  const { helada, faltaAguaSeco } = e.riesgosMes
  const n = e.suelo.mesesSinCultivo
  return (
    <section className="fade-in flex flex-col gap-2 rounded-r-3 border border-hair bg-surface p-3">
      <h2 className="flex items-center gap-2 text-fs-2 font-extrabold">
        <span aria-hidden="true" className="inline-grid h-8 w-8 flex-none place-items-center rounded-r-1 bg-ink text-white">{e.letra}</span>
        <span className="min-w-0"><Tr k="cal.rot" p={{ letra: e.letra, cultivos: nombres }} /></span>
      </h2>
      {e.esActual && <p className="m-0 font-bold"><Tr k="tag.actual" /></p>}
      <p className="m-0 flex flex-wrap items-center gap-2 font-bold">
        <RiskBadge nivel={e.suelo.nivel} />
        {n === 0 ? <Tr k="cal.sin.ninguno" /> : <Tr k="ind.suelo" />}
        {n > 0 && <span>{n === 1 ? <Tr k="soil.note.1" /> : <Tr k="soil.note.n" p={{ n }} />}</span>}
      </p>

      <div aria-hidden="true" className="grid gap-x-1 gap-y-0.5" style={{ gridTemplateColumns: '3.25rem minmax(0,1fr) 28px 28px', gridTemplateRows: 'auto repeat(12, 44px)' }}>
        <span className="font-bold text-ink-2" style={{ gridColumn: 1, gridRow: 1 }}><Tr k="cal.col.mes" /></span>
        <span className="grid place-items-center" style={{ gridColumn: 3, gridRow: 1 }}><Icon name="water" /></span>
        <span className="grid place-items-center" style={{ gridColumn: 4, gridRow: 1 }}><Icon name="frost" /></span>
        {MESES_ANIO.map((m, i) => (
          <div key={m} className="flex items-center border-t border-hair font-bold" style={{ gridColumn: '1 / -1', gridRow: i + 2 }}>
            <Tr k={`mes.${m}`} />
          </div>
        ))}
        {segs.map((s) => {
          const sin = s.cultivo === 'sin_cultivo'
          return (
            <div key={s.fila} className={`${sin ? 'cal-bare' : 'cal-crop'} flex min-w-0 ${s.largo === 1 ? 'flex-row items-center gap-1' : 'flex-col gap-0.5'} overflow-hidden rounded-r-1 p-1 font-bold leading-[1.1]`}
              style={{ gridColumn: 2, gridRow: `${s.fila + 2} / span ${s.largo}` }}>
              {sin ? <><Icon name="soil" size="sm" /><span className="min-w-0 bg-surface/90"><Tr k={s.largo > 1 ? 'ind.suelo' : 'cal.suelo.corto'} /></span></> : <Tr k={`cultivo.${s.cultivo}`} />}
            </div>
          )
        })}
        {rangosDeMeses(faltaAguaSeco).map((r) => <Franja key={`a${r.fila}`} col={3} {...r} clase="cal-agua" icono="water" />)}
        {rangosDeMeses(helada).map((r) => <Franja key={`h${r.fila}`} col={4} {...r} clase="cal-helada" icono="frost" />)}
      </div>

      <ul className="sr-only">
        {tramosSembrados(e.cultivos).map((c) => (
          <li key={`${c.cultivo}${c.mesDesde}`}><Tr k="cal.lista.cultivo" p={{ cultivo: t(`cultivo.${c.cultivo}`), desde: t(`mes.${c.mesDesde}`), hasta: t(`mes.${c.mesHasta}`) }} /></li>
        ))}
        <li>{helada.length ? <Tr k="cal.lista.helada" p={{ meses: meses(helada) }} /> : <Tr k="cal.lista.nohelada" />}</li>
        <li>{faltaAguaSeco.length ? <Tr k="cal.lista.agua" p={{ meses: meses(faltaAguaSeco) }} /> : <Tr k="cal.lista.noagua" />}</li>
      </ul>
    </section>
  )
}

const LEYENDA: { k: string; clase: string; icono: IconName | null }[] = [
  { k: 'cal.leg.cultivo', clase: 'cal-crop', icono: null },
  { k: 'cal.leg.suelo', clase: 'cal-bare', icono: 'soil' },
  { k: 'cal.leg.agua', clase: 'cal-rail cal-agua', icono: 'water' },
  { k: 'cal.leg.helada', clase: 'cal-rail cal-helada', icono: 'frost' },
]

export function Calendario() {
  const resp = cargarEstrategias(useZona().zonaId)
  const [elegida, setElegida] = useState<string | null>(null)
  const sel = resp.estrategias.find((e) => e.id === elegida) ?? resp.estrategias.find((e) => e.esActual) ?? resp.estrategias[0]
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.cal" /></h1>
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />

      <section className="flex flex-col gap-2">
        <h2 className="text-fs-2 font-extrabold"><Tr k="cal.sin.title" /></h2>
        <p className="m-0 text-ink-2"><Tr k="cal.toque" /></p>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {resp.estrategias.map((e) => {
            const on = e === sel
            const n = e.suelo.mesesSinCultivo
            return (
              <li key={e.id}>
                <button type="button" aria-pressed={on} onClick={() => setElegida(e.id)}
                  className={`press flex min-h-tap w-full cursor-pointer flex-wrap items-center gap-x-2 gap-y-1 rounded-r-3 border px-3 py-2 text-left font-bold text-ink ${on ? 'border-brand bg-brand-tint' : 'border-hair bg-surface'}`}>
                  <span className="sr-only"><Tr k="cal.rot.sr" p={{ letra: e.letra }} /></span>
                  <span aria-hidden="true" className={`inline-grid h-8 w-8 flex-none place-items-center rounded-r-1 text-white ${on ? 'bg-brand' : 'bg-ink'}`}>{e.letra}</span>
                  <RiskBadge nivel={e.suelo.nivel} />
                  <span className="min-w-0 flex-1">
                    {n === 0 ? <Tr k="cal.sin.ninguno" /> : n === 1 ? <Tr k="soil.note.1" /> : <Tr k="soil.note.n" p={{ n }} />}
                  </span>
                  {on && <Icon name="check" size="md" className="flex-none text-brand" />}
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <p className="m-0 flex items-start gap-2 text-ink-2"><Icon name="water" size="sm" className="mt-1" /><Tr k="cal.seco" /></p>
      {sel && <Rotacion key={sel.id} e={sel} />}

      <Plegable className="border-t border-hair pt-1" cabecera={() => <span className="text-fs-1 font-extrabold"><Tr k="cal.leg.title" /></span>}>
        <ul className="m-0 flex list-none flex-col gap-2 p-0 pb-2 pt-1">
          {LEYENDA.map((l) => (
            <li key={l.k} className="flex items-center gap-3">
              <span aria-hidden="true" className={`${l.clase} grid h-7 w-11 flex-none place-items-center rounded-r-1`}>
                {l.icono && <span className="grid h-5 w-5 place-items-center rounded-r-1 bg-surface text-ink"><Icon name={l.icono} size="sm" /></span>}
              </span>
              <Tr k={l.k} />
            </li>
          ))}
        </ul>
      </Plegable>
    </>
  )
}
