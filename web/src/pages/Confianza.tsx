import { useLayoutEffect, useRef, useState } from 'react'
import { useZona } from '@/data/zona'
import { cargarConfianza } from '@/data'
import { aciertosDeCada10, correlacion, errorTipico, indicesRotulos } from '@/lib/confianza'
import type { FuenteNasa, RespuestaConfianza } from '@/types'
import { DataStamp } from '@/components/DataStamp'
import { SourceChip } from '@/components/SourceChip'
import { TechReviewCallout } from '@/components/TechReviewCallout'
import { Icon } from '@/components/Icon'
import { Plegable } from '@/components/Plegable'
import { EmptyState } from '@/components/states'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

type Serie = RespuestaConfianza['serie']

const ALTO = 280
const M = { l: 40, r: 12, t: 12, b: 32 }

/** Dos líneas: continuo = modelo, discontinuo = otra fuente. Mide su propio ancho para no depender de scroll. */
function Grafico({ serie, aria }: { serie: Serie; aria: string }) {
  const { lang } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(320)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(240, el.clientWidth)))
    ro.observe(el)
    setW(Math.max(240, el.clientWidth))
    return () => ro.disconnect()
  }, [])

  const pw = w - M.l - M.r
  const ph = ALTO - M.t - M.b
  // escala fija 0 a 40; si un valor la pasa, sube de 10 en 10 para que nada quede fuera
  const tope = Math.max(40, Math.ceil(Math.max(...serie.flatMap((p) => [p.modelo, p.satelite])) / 10) * 10)
  const ticks = Array.from({ length: tope / 10 + 1 }, (_, i) => i * 10)
  const x = (i: number) => M.l + (i / (serie.length - 1)) * pw
  const y = (v: number) => M.t + ph - (v / tope) * ph
  const linea = (k: 'modelo' | 'satelite') => serie.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`).join(' ')
  // más de un año: mes y año corto; si no, solo el mes
  const largo = serie.length > 52
  const rotulo = (f: string) => new Intl.DateTimeFormat(lang === 'en' ? 'en' : 'es', { month: 'short', ...(largo && { year: '2-digit' }), timeZone: 'UTC' }).format(new Date(f)).replace(/\./g, '')
  // pocos rótulos repartidos para que no se toquen a 320 px; los de las puntas se alinean hacia adentro
  const rotulos = indicesRotulos(serie.length, pw < 360 ? 4 : 5)

  return (
    <div ref={ref} className="w-full">
      <svg role="img" aria-label={aria} width={w} height={ALTO} viewBox={`0 0 ${w} ${ALTO}`} className="block max-w-full overflow-visible">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={M.l} x2={w - M.r} y1={y(v)} y2={y(v)} stroke="var(--hair)" strokeWidth={1} />
            <text x={M.l - 8} y={y(v) + 5} textAnchor="end" fontSize={16} className="fill-ink-2">{v}</text>
          </g>
        ))}
        {rotulos.map((i, j) => (
          <text key={i} x={x(i)} y={ALTO - 8} textAnchor={j === 0 ? 'start' : j === rotulos.length - 1 ? 'end' : 'middle'} fontSize={16} className="fill-ink-2">{rotulo(serie[i].fecha)}</text>
        ))}
        <path d={linea('satelite')} fill="none" stroke="var(--rain)" strokeWidth={3} strokeDasharray="9 6" strokeLinejoin="round" />
        <path d={linea('modelo')} fill="none" stroke="var(--brand)" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function Fila({ nombre, valor, detalle }: { nombre: string; valor: string; detalle: string }) {
  return (
    <li className="flex flex-col gap-1 border-t border-hair py-3 first:border-t-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <b>{nombre}</b>
        <span className="text-fs-1 font-extrabold tabular-nums">{valor}</span>
      </div>
      {detalle && <p className="m-0 text-ink-2">{detalle}</p>}
    </li>
  )
}

export function Confianza() {
  const { lang, t } = useI18n()
  const resp = cargarConfianza(useZona().zonaId)
  const { fuenteValidacion: fuente, serie } = resp
  const lugar = lang === 'en' ? 'en' : 'es'
  const num = (v: number, d: number) => new Intl.NumberFormat(lugar, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v)
  const dia = (f: string) => new Intl.DateTimeFormat(lugar, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(f)).replace(/\./g, '')
  const otro = t(`conf.serie.${fuente}`)
  const chip: FuenteNasa = fuente === 'SMAP' ? 'SMAP' : 'POWER'
  const sd = t('lvl.sin')
  const aciertos = aciertosDeCada10(serie)
  const corr = correlacion(serie)
  const err = errorTipico(serie)
  const h1 = <h1 className="text-fs-3 font-extrabold"><Tr k="t.confianza" /></h1>
  if (serie.length < 2 || aciertos === null) {
    return (
      <>
        {h1}
        <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />
        <EmptyState titulo={t('conf.vacio')} />
        <TechReviewCallout textoClave="conf.tecnico" />
      </>
    )
  }
  const primero = serie[0]
  const ultimo = serie[serie.length - 1]
  const max = Math.max(...serie.flatMap((p) => [p.modelo, p.satelite]))
  const aria = t('conf.graf.aria', {
    desde: dia(resp.periodo.desde), hasta: dia(resp.periodo.hasta), otro,
    m0: num(primero.modelo, 1), m1: num(ultimo.modelo, 1), s0: num(primero.satelite, 1), s1: num(ultimo.satelite, 1), max: num(max, 1),
  })
  const h2 = 'mb-2 text-fs-2 font-extrabold'
  const plg = 'rounded-r-3 border border-hair bg-surface px-4 py-1'
  return (
    <>
      {h1}
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />

      <section aria-labelledby="conf-titular" className="rounded-r-3 border border-hair bg-surface p-4">
        <p id="conf-titular" className="m-0 text-fs-3 font-extrabold leading-tight sm:text-fs-4"><Tr k={`conf.titular.${fuente}`} p={{ n: aciertos }} /></p>
        <p className="m-0 mt-2 text-fs-1 text-ink-2"><Tr k="conf.explica" /></p>
      </section>

      <section aria-labelledby="conf-graf" className="rounded-r-3 border border-hair bg-surface p-4">
        <h2 id="conf-graf" className={h2}><Tr k="conf.graf.titulo" /></h2>
        <p className="m-0 mb-2 font-bold text-ink-2"><Tr k="conf.graf.eje" /></p>
        <p className="m-0 mb-2 text-ink-2"><Tr k="conf.escala" /></p>
        <Grafico serie={serie} aria={aria} />
        <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-5 gap-y-1 p-0" aria-hidden="true">
          <li className="flex items-center gap-2"><svg width="32" height="8"><line x1="0" x2="32" y1="4" y2="4" stroke="var(--brand)" strokeWidth="3" /></svg><Tr k="conf.serie.modelo" /></li>
          <li className="flex items-center gap-2"><svg width="32" height="8"><line x1="0" x2="32" y1="4" y2="4" stroke="var(--rain)" strokeWidth="3" strokeDasharray="9 6" /></svg>{otro}</li>
        </ul>
        <details className="mt-3">
          <summary className="flex min-h-11 cursor-pointer items-center font-bold text-brand"><Tr k="conf.tabla" /></summary>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-line">
                  <th scope="col" className="py-2 pr-2"><Tr k="conf.col.fecha" /></th>
                  <th scope="col" className="py-2 pr-2"><Tr k="conf.col.modelo" /></th>
                  <th scope="col" className="py-2"><Tr k="conf.col.otro" p={{ otro }} /></th>
                </tr>
              </thead>
              <tbody>
                {serie.map((p) => (
                  <tr key={p.fecha} className="border-b border-hair">
                    <th scope="row" className="py-1.5 pr-2 font-normal">{dia(p.fecha)}</th>
                    <td className="py-1.5 pr-2">{num(p.modelo, 1)}</td>
                    <td className="py-1.5">{num(p.satelite, 1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      {fuente === 'GWETROOT' && (
        <div role="note" className="rounded-r-2 border border-medio-edge bg-medio-bg px-3 py-2 text-medio-fg">
          <p className="m-0 flex items-center gap-1.5 font-extrabold"><Icon name="warn" size="sm" /><Tr k="conf.aviso.titulo" /></p>
          <p className="m-0"><Tr k="conf.aviso.GWETROOT" /></p>
        </div>
      )}

      <Plegable className={plg} cabecera={() => <span className="text-fs-2 font-extrabold"><Tr k="conf.num.titulo" /></span>}>
        <ul className="m-0 list-none p-0 pt-1">
          <Fila nombre={t('conf.num.coin')} valor={aciertos === null ? sd : t('conf.num.coin.v', { n: aciertos })} detalle={t('conf.num.coin.d')} />
          <Fila nombre={t('conf.num.corr')} valor={corr === null ? sd : num(corr, 2)} detalle={t('conf.num.corr.d')} />
          <Fila nombre={t('conf.num.err')} valor={err === null ? sd : t('conf.num.err.v', { v: num(err, 1) })} detalle={t('conf.num.err.d')} />
          <Fila nombre={t('conf.num.sem')} valor={t('conf.num.sem.v', { n: serie.length })} detalle="" />
          <Fila nombre={t('conf.num.per')} valor={t('conf.num.per.v', { desde: dia(resp.periodo.desde), hasta: dia(resp.periodo.hasta) })} detalle="" />
        </ul>
        <div className="mt-2 flex flex-col gap-2 border-t border-hair pb-3 pt-3">
          <p className="m-0 flex flex-wrap items-center gap-2"><Tr k="conf.num.modelo" /><SourceChip fuente="POWER" /></p>
          <p className="m-0 flex flex-wrap items-center gap-2"><Tr k="conf.num.comp" /><SourceChip fuente={chip} /></p>
        </div>
      </Plegable>

      <Plegable className={plg} cabecera={() => <span className="text-fs-2 font-extrabold"><Tr k="conf.no.titulo" /></span>}>
        <ul className="m-0 flex list-disc flex-col gap-1.5 pb-3 pl-5 pt-1">
          {[1, 2, 3, 4, 5].map((n) => <li key={n}><Tr k={`conf.no.${n}`} /></li>)}
          {fuente === 'SMAP' && <li><Tr k="conf.no.6" /></li>}
        </ul>
      </Plegable>

      <TechReviewCallout textoClave="conf.tecnico" />
    </>
  )
}
