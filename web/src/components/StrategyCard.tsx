import { useId, useState } from 'react'
import type { Estrategia, NivelRiesgo, Prioridad, TipoAnio } from '@/types'
import { Icon, type IconName } from './Icon'
import { RiskBadge } from './RiskBadge'
import { SourceChip } from './SourceChip'
import { GapNotice } from './GapNotice'
import { TechReviewCallout } from './TechReviewCallout'
import { Colapso, Plegable } from './Plegable'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

type Ind = 'agua' | 'helada' | 'suelo'
const IND_ICON: Record<Ind, IconName> = { agua: 'water', helada: 'frost', suelo: 'soil' }

function useNiveles(e: Estrategia, anio: TipoAnio) {
  const { t } = useI18n()
  const agua = e.agua[anio]
  const notaSuelo = e.suelo.mesesSinCultivo === 1 ? t('soil.note.1') : t('soil.note.n', { n: e.suelo.mesesSinCultivo })
  return [
    { k: 'agua' as Ind, nivel: (agua?.nivel ?? 'sin_dato') as NivelRiesgo, nota: agua ? t(`water.note.${anio}`, { mm: agua.faltaAguaMm }) : t('nodata.year') },
    { k: 'helada' as Ind, nivel: e.helada.nivel, nota: t(e.helada.notaClave) },
    { k: 'suelo' as Ind, nivel: e.suelo.nivel, nota: notaSuelo },
  ]
}

/** Cultivos en una línea. Sin meses: solo los sembrados, «Maíz + Haba» (la tierra sin cultivo ya sale en su indicador). */
function Cultivos({ e, conMeses = false }: { e: Estrategia; conMeses?: boolean }) {
  const { t } = useI18n()
  return (
    <>
      {conMeses
        ? e.cultivos.map((c) => `${t(`cultivo.${c.cultivo}`)} (${t(`mes.${c.mesDesde}`)}–${t(`mes.${c.mesHasta}`)})`).join(' → ')
        : [...new Set(e.cultivos.filter((c) => c.cultivo !== 'sin_cultivo').map((c) => t(`cultivo.${c.cultivo}`)))].join(' + ')}
    </>
  )
}

/** Tres indicadores con su nota y ayuda, y el detalle plegado. */
function Cuerpo({ e, anio }: { e: Estrategia; anio: TipoAnio }) {
  const uid = useId()
  const { t } = useI18n()
  const [help, setHelp] = useState<Ind | null>(null)
  const [open, setOpen] = useState(false)
  const rows = useNiveles(e, anio)
  const detId = `${uid}-det`
  return (
    <>
      <ul className="m-0 flex list-none flex-col p-0">
        {rows.map((r) => (
          <li key={r.k} className="grid grid-cols-[1fr_auto] items-center gap-x-2 border-t border-hair py-2 first:border-t-0">
            <button type="button" aria-expanded={help === r.k} aria-controls={`${uid}-help-${r.k}`} aria-label={t('help.toggle', { indicador: t(`ind.${r.k}`) })}
              onClick={() => setHelp(help === r.k ? null : r.k)}
              className="plg-btn press inline-flex min-h-tap cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left text-fs-1 font-bold text-ink">
              <Icon name={IND_ICON[r.k]} size="lg" />
              <span><Tr k={`ind.${r.k}`} /></span>
              <Icon name="help" size="sm" className="text-ink-2" />
            </button>
            {/* solo el agua cambia con el tipo de año: ese bloque entra con un fundido al cambiar */}
            <span key={r.k === 'agua' ? anio : r.k} className={r.k === 'agua' ? 'fade-in' : ''}><RiskBadge nivel={r.nivel} /></span>
            <span key={r.k === 'agua' ? `n${anio}` : `n${r.k}`} className={`col-span-2 text-ink-2 ${r.k === 'agua' ? 'fade-in' : ''}`}>{r.nota}</span>
            <div className="col-span-2">
              <Colapso abierto={help === r.k} id={`${uid}-help-${r.k}`}>
                <p className="m-0 mt-2 rounded-r-2 bg-brand-tint p-3 font-medium text-ink">{t(`help.${r.k}`)}</p>
              </Colapso>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" aria-expanded={open} aria-controls={detId} onClick={() => setOpen(!open)}
        className="plg-btn press flex min-h-tap w-full cursor-pointer items-center justify-between gap-2 border-0 border-t border-hair bg-transparent px-0 font-bold text-brand">
        <span><Tr k={open ? 'more.close' : 'more.open'} /></span>
        <Icon name="chev" size="sm" className={`chev ${open ? 'rotate-180' : ''}`} />
      </button>
      <Colapso abierto={open} id={detId}>
        <div className="flex flex-col gap-4 pt-2">
          <div><h3 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.why" /></h3><p className="m-0"><Tr k={e.textos.porQue} /></p></div>
          <div>
            <h3 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.ev" /></h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {e.evidencia.map((ev) => (
                <li key={ev.textoClave}>
                  <p className="m-0"><Tr k={ev.valor === 1 && t(`${ev.textoClave}.1`) !== `${ev.textoClave}.1` ? `${ev.textoClave}.1` : ev.textoClave} p={{ valor: ev.valor }} /></p>
                  <p className="m-0 flex flex-wrap items-center gap-2 text-ink-2">{ev.fuentes.map((f) => <SourceChip key={f} fuente={f} />)}<span><Tr k={ev.fuenteDetalleClave} /></span></p>
                </li>
              ))}
            </ul>
          </div>
          <div><h3 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.ben" /></h3><p className="m-0"><Tr k={e.textos.beneficio} /></p></div>
          <GapNotice textoClave={e.textos.noSabemos} sinDatoClave={e.sinDatoClave} />
          <TechReviewCallout textoClave={e.textos.tecnico} />
        </div>
      </Colapso>
    </>
  )
}

const letra = (l: string, top: boolean) => (
  <span aria-hidden="true" className={`inline-grid h-8 w-8 flex-none place-items-center rounded-r-1 font-extrabold text-white ${top ? 'bg-brand' : 'bg-ink'}`}>{l}</span>
)

/** Variante `principal`: la recomendada, abierta. Variante `compacta`: una fila que despliega la tarjeta completa. */
export function StrategyCard({ estrategia: e, anio, variante = 'principal', prioridades }: {
  estrategia: Estrategia; anio: TipoAnio; variante?: 'principal' | 'compacta'; prioridades?: readonly Prioridad[]
}) {
  const uid = useId()
  const { lang, t } = useI18n()
  const rows = useNiveles(e, anio)

  if (variante === 'compacta') {
    return (
      <Plegable className="rounded-r-3 border border-hair bg-surface px-3 py-1"
        cabecera={() => (
          <span className="flex flex-col gap-1 py-1">
            <span className="flex items-center gap-2">
              {letra(e.letra, false)}
              <span className="min-w-0 font-bold"><Cultivos e={e} /></span>
            </span>
            <span className="flex flex-wrap items-center gap-1">
              {rows.map((r) => (
                <span key={r.k === 'agua' ? `agua-${anio}` : r.k} className={r.k === 'agua' ? 'fade-in' : ''}>
                  <RiskBadge nivel={r.nivel} indicador={{ icono: IND_ICON[r.k], clave: `ind.${r.k}` }} />
                </span>
              ))}
            </span>
          </span>
        )}>
        <div className="flex flex-col gap-2 pb-3 pt-1">
          {e.esActual && <p className="m-0 font-bold text-brand"><Tr k="tag.actual" /></p>}
          <p className="m-0 text-fs-1 font-extrabold leading-tight"><Tr k={e.textos.veredicto} /></p>
          <p className="m-0 text-ink-2"><Cultivos e={e} conMeses /></p>
          <Cuerpo e={e} anio={anio} />
        </div>
      </Plegable>
    )
  }

  const lista = prioridades?.length
    ? new Intl.ListFormat(lang === 'en' ? 'en' : 'es', { style: 'long', type: 'conjunction' }).format(prioridades.map((p) => t(`prio.${p}`).toLocaleLowerCase(lang === 'en' ? 'en' : 'es')))
    : ''
  return (
    <article aria-labelledby={`${uid}-v`} className="flex flex-col gap-3 rounded-r-3 border-2 border-brand bg-surface p-4">
      <div className="flex items-center gap-2">
        {letra(e.letra, true)}
        <span className="font-bold text-brand"><Tr k={e.esActual ? 'tag.actual' : 'tag.alt'} /></span>
      </div>
      <h2 id={`${uid}-v`} className="text-fs-3 font-extrabold leading-tight"><Tr k={e.textos.veredicto} /></h2>
      <p className="m-0 text-ink-2"><Cultivos e={e} conMeses /></p>
      {lista && <p className="m-0 text-ink-2"><Tr k="cmp.prio" p={{ lista }} /></p>}
      <Cuerpo e={e} anio={anio} />
    </article>
  )
}
