import { useId, useState } from 'react'
import type { Estrategia, NivelRiesgo, TipoAnio } from '@/types'
import { Icon, type IconName } from './Icon'
import { RiskBadge } from './RiskBadge'
import { SourceChip } from './SourceChip'
import { GapNotice } from './GapNotice'
import { TechReviewCallout } from './TechReviewCallout'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

type Ind = 'agua' | 'helada' | 'suelo'
const IND_ICON: Record<Ind, IconName> = { agua: 'water', helada: 'frost', suelo: 'soil' }

function CropLine({ e }: { e: Estrategia }) {
  const { t } = useI18n()
  return (
    <p className="m-0 text-ink-2">
      {e.cultivos
        .map((c) => `${t(`cultivo.${c.cultivo}`)} (${t(`mes.${c.mesDesde}`)}–${t(`mes.${c.mesHasta}`)})`)
        .join(' → ')}
    </p>
  )
}

export function StrategyCard({ estrategia: e, anio, total, defaultOpen = false }: { estrategia: Estrategia; anio: TipoAnio; total: number; defaultOpen?: boolean }) {
  const uid = useId()
  const { t } = useI18n()
  const [open, setOpen] = useState(defaultOpen)
  const [help, setHelp] = useState<Ind | null>(null)
  const top = e.posicion === 1
  const agua = e.agua[anio]
  const nivelAgua: NivelRiesgo = agua?.nivel ?? 'sin_dato'
  const notaAgua = agua ? t(`water.note.${anio}`, { mm: agua.faltaAguaMm }) : t('nodata.year')
  const notaSuelo = e.suelo.mesesSinCultivo === 1 ? t('soil.note.1') : t('soil.note.n', { n: e.suelo.mesesSinCultivo })
  const rows: { k: Ind; nivel: NivelRiesgo; nota: string }[] = [
    { k: 'agua', nivel: nivelAgua, nota: notaAgua },
    { k: 'helada', nivel: e.helada.nivel, nota: t(e.helada.notaClave) },
    { k: 'suelo', nivel: e.suelo.nivel, nota: notaSuelo },
  ]
  const helpId = `${uid}-help`
  const detId = `${uid}-det`

  return (
    <article aria-labelledby={`${uid}-v`} className={`flex flex-col gap-3 rounded-r-3 bg-surface p-4 ${top ? 'border-[3px] border-brand' : 'border-2 border-hair'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span aria-hidden="true" className={`inline-grid h-8 w-8 place-items-center rounded-r-1 font-extrabold text-white ${top ? 'bg-brand' : 'bg-ink'}`}>{e.letra}</span>
        <span className="font-bold"><Tr k={e.esActual ? 'tag.actual' : 'tag.alt'} /></span>
        <span className="ml-auto font-bold text-brand">{t('rank', { n: e.posicion, total })}</span>
      </div>
      <h3 id={`${uid}-v`} className="text-fs-2 font-extrabold leading-tight"><Tr k={e.textos.veredicto} /></h3>
      <CropLine e={e} />
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {rows.map((r) => (
          <li key={r.k} className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-0.5 border-t border-hair pt-2">
            <button type="button" aria-expanded={help === r.k} aria-controls={helpId} aria-label={t('help.toggle', { indicador: t(`ind.${r.k}`) })}
              onClick={() => setHelp(help === r.k ? null : r.k)}
              className="inline-flex min-h-tap cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left text-fs-1 font-bold text-ink">
              <Icon name={IND_ICON[r.k]} size="lg" />
              <span><Tr k={`ind.${r.k}`} /></span>
              <Icon name="help" size="sm" className="text-ink-2" />
            </button>
            <RiskBadge nivel={r.nivel} />
            <span className="col-span-2 text-ink-2">{r.nota}</span>
          </li>
        ))}
      </ul>
      <p id={helpId} role="status" hidden={!help} className="m-0 rounded-r-2 border-2 border-bajo-fg bg-bajo-bg p-3 font-medium text-bajo-fg">
        {help ? t(`help.${help}`) : ''}
      </p>
      <button type="button" aria-expanded={open} aria-controls={detId} onClick={() => setOpen(!open)}
        className={`flex min-h-tap w-full cursor-pointer items-center justify-center gap-2 rounded-r-2 border-2 border-brand font-bold ${open ? 'bg-brand text-white' : 'bg-surface text-brand'}`}>
        <span><Tr k={open ? 'more.close' : 'more.open'} /></span>
        <Icon name="chev" size="sm" className={`chev ${open ? 'rotate-180' : ''}`} />
      </button>
      <div id={detId} hidden={!open} className="flex flex-col gap-4">
        <div><h4 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.why" /></h4><p className="m-0"><Tr k={e.textos.porQue} /></p></div>
        <div>
          <h4 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.ev" /></h4>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {e.evidencia.map((ev) => (
              <li key={ev.textoClave}>
                <p className="m-0"><Tr k={ev.valor === 1 && t(`${ev.textoClave}.1`) !== `${ev.textoClave}.1` ? `${ev.textoClave}.1` : ev.textoClave} p={{ valor: ev.valor }} /></p>
                <p className="m-0 flex flex-wrap items-center gap-2 text-ink-2">{ev.fuentes.map((f) => <SourceChip key={f} fuente={f} />)}<span><Tr k={ev.fuenteDetalleClave} /></span></p>
              </li>
            ))}
          </ul>
        </div>
        <div><h4 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.ben" /></h4><p className="m-0"><Tr k={e.textos.beneficio} /></p></div>
        <GapNotice textoClave={e.textos.noSabemos} sinDatoClave={e.sinDatoClave} />
        <TechReviewCallout textoClave={e.textos.tecnico} />
      </div>
    </article>
  )
}
