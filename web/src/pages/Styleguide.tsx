import { useState } from 'react'
import type { Chakra, Estrategia, NivelRiesgo } from '@/types'
import data from '@/fixtures/estrategias.json'
import { ChakraField } from '@/components/ChakraField'
import chakras from '@/fixtures/chakras.json'
import { AppIcons } from './styleguide-icons'
import { DataStamp } from '@/components/DataStamp'
import { GapNotice } from '@/components/GapNotice'
import { Logo } from '@/components/Icon'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { RiskBadge, riskPatternClass } from '@/components/RiskBadge'
import { SourceChip } from '@/components/SourceChip'
import { StrategyCard } from '@/components/StrategyCard'
import { TechReviewCallout } from '@/components/TechReviewCallout'
import { YearTypeToggle } from '@/components/YearTypeToggle'
import { EmptyState, ErrorState, LoadingState } from '@/components/states'
import { Tr } from '@/i18n/Tr'
import type { TipoAnio } from '@/types'

const TOKENS = [
  '--ground', '--surface', '--ink', '--ink-2', '--brand', '--brand-tint', '--line', '--hair',
  '--bajo-fg', '--bajo-bg', '--bajo-dot', '--bajo-solid', '--medio-fg', '--medio-bg', '--medio-stripe', '--medio-solid', '--medio-edge', '--alto-fg', '--alto-bg',
  '--rain', '--focus', '--fs-0', '--fs-1', '--fs-2', '--fs-3', '--fs-4', '--fs-5',
  '--s-1', '--s-2', '--s-3', '--s-4', '--s-5', '--s-6', '--s-7', '--s-8', '--r-1', '--r-2', '--r-3', '--tap',
]
const NIVELES: NivelRiesgo[] = ['bajo', 'medio', 'alto', 'sin_dato']
const isColor = (v: string) => /^#|^rgb/.test(v)

function Section({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-fs-2 font-extrabold"><Tr k={titulo} /></h2>
      {children}
    </section>
  )
}

export function Styleguide() {
  const [anio, setAnio] = useState<TipoAnio>('seco')
  const [vals] = useState<Record<string, string>>(() => {
    const cs = getComputedStyle(document.documentElement)
    return Object.fromEntries(TOKENS.map((n) => [n, cs.getPropertyValue(n).trim()]))
  })
  const est = (data.estrategias as Estrategia[]).find((e) => e.posicion === 1)!
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.styleguide" /></h1>
      <p className="m-0 text-ink-2"><Tr k="sg.intro" /></p>

      <Section titulo="sg.risk">
        <div className="grid gap-3 sm:grid-cols-2">
          {NIVELES.map((n) => (
            <div key={n} className="flex flex-col gap-2 rounded-r-2 border border-hair bg-surface p-3">
              <RiskBadge nivel={n} />
              {n !== 'sin_dato' && <span className={`pat ${riskPatternClass(n)}`} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </Section>

      <Section titulo="sg.comp">
        <div className="flex flex-wrap items-center gap-3"><Logo size={16} /><Logo size={32} /><Logo size={96} /><LanguageSwitcher /></div>
        <div className="flex flex-wrap gap-2"><SourceChip fuente="SMAP" /><SourceChip fuente="IMERG" /><SourceChip fuente="POWER" /></div>
        <DataStamp zona={data.zona} ultimoDato={data.ultimoDato} />
        <YearTypeToggle value={anio} onChange={setAnio} />
        <GapNotice textoClave="sg.sample.gap" sinDatoClave="A.nodato" />
        <TechReviewCallout textoClave="sg.sample.tec" />
        <AppIcons />
        <ChakraField chakras={chakras.chakras as Chakra[]} filas={chakras.filas} columnas={chakras.columnas} seleccionId={undefined} onSelect={() => {}} />
        <StrategyCard estrategia={est} anio={anio} total={data.estrategias.length} />
      </Section>

      <Section titulo="sg.states">
        <EmptyState titulo={<Tr k="state.empty.title" />} />
        <LoadingState />
        <ErrorState onRetry={() => undefined} />
      </Section>

      <Section titulo="sg.tokens">
        <p className="m-0 text-ink-2"><Tr k="sg.tokens.desc" /></p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead><tr><th className="p-2"><Tr k="sg.col.token" /></th><th className="p-2"><Tr k="sg.col.valor" /></th></tr></thead>
            <tbody>
              {TOKENS.map((n) => (
                <tr key={n} className="border-t border-hair">
                  <td className="p-2 font-mono">{n}</td>
                  <td className="p-2 font-mono">
                    <span className="inline-flex items-center gap-2">
                      {isColor(vals[n] ?? '') && <i aria-hidden="true" className="inline-block h-4 w-4 flex-none rounded-sm border border-line" style={{ background: `var(${n})` }} />}
                      {vals[n]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  )
}
