import { useState } from 'react'
import { useZona } from '@/data/zona'
import { cargarChakras } from '@/data'
import type { NivelRiesgo } from '@/types'
import { ACCION_NIVEL, ICONO_NIVEL, contarPorNivel, masUrgente, resumen } from '@/lib/chakras'
import { ChakraField } from '@/components/ChakraField'
import { DataStamp } from '@/components/DataStamp'
import { EmptyState } from '@/components/states'
import { Icon } from '@/components/Icon'
import { SourceChip } from '@/components/SourceChip'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'
import { href } from '@/router'

const FRANJA: Record<NivelRiesgo, string> = {
  alto: 'border-alto-bg bg-alto-bg text-alto-fg',
  medio: 'border-medio-edge bg-medio-solid text-ink',
  bajo: 'border-bajo-solid bg-bajo-solid text-white',
  sin_dato: 'border-dashed border-line bg-surface text-ink-2',
}
const CONTADORES = [
  { nivel: 'alto', k: 'chk.cnt.alto', corto: 'chk.pill.alto' },
  { nivel: 'medio', k: 'chk.cnt.medio', corto: 'chk.pill.medio' },
  { nivel: 'bajo', k: 'chk.cnt.bajo', corto: 'chk.pill.bajo' },
  { nivel: 'sin_dato', k: 'chk.accion.sin', corto: 'chk.pill.sin' },
] as const
const LEYENDA: { nivel: NivelRiesgo; cls: string }[] = [
  { nivel: 'alto', cls: 'lv-alto' }, { nivel: 'medio', cls: 'lv-medio' }, { nivel: 'bajo', cls: 'lv-bajo' }, { nivel: 'sin_dato', cls: 'lv-sin' },
]

export function MisChakras() {
  const { t } = useI18n()
  const resp = cargarChakras(useZona().zonaId)
  const [sel, setSel] = useState<string | undefined>(() => masUrgente(resp.chakras)?.id)
  const [filtro, setFiltro] = useState<NivelRiesgo | null>(null)
  const conteo = contarPorNivel(resp.chakras)
  const c = resp.chakras.find((x) => x.id === sel) ?? masUrgente(resp.chakras)
  const frase = resumen(conteo)
  return (
    <>
      <h1 className="text-fs-3 font-extrabold"><Tr k="t.chacra" /></h1>
      <DataStamp zona={resp.zona} ultimoDato={resp.ultimoDato} esEjemplo={resp.esDatoDeEjemplo} />

      {frase === null ? <EmptyState titulo={t('chk.vacio')} /> : (
        <>
          <p className="m-0 text-fs-2 font-extrabold leading-snug"><Tr k={frase.k} p={frase.p} /></p>

          <h2 className="sr-only"><Tr k="chk.sec.campo" /></h2>
          <ChakraField chakras={resp.chakras} filas={resp.filas} columnas={resp.columnas} seleccionId={sel} onSelect={setSel} resaltar={filtro} />

          <h2 className="sr-only"><Tr k="chk.sec.resumen" /></h2>
          <div className="flex flex-wrap gap-2">
            {CONTADORES.filter(({ nivel }) => nivel !== 'sin_dato' || conteo.sin_dato > 0).map(({ nivel, k, corto }) => (
              <button key={nivel} type="button" aria-pressed={filtro === nivel} disabled={conteo[nivel] === 0} onClick={() => setFiltro(filtro === nivel ? null : nivel)}
                aria-label={t(conteo[nivel] === 1 ? 'chk.cnt.aria.1' : 'chk.cnt.aria', { palabra: t(k), n: conteo[nivel] })}
                className={`press inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-bold disabled:cursor-not-allowed disabled:opacity-60 ${FRANJA[nivel]} aria-pressed:shadow-[inset_0_0_0_3px_var(--brand),inset_0_0_0_5px_var(--surface)]`}>
                <Icon name={ICONO_NIVEL[nivel]} size="sm" /><span aria-hidden="true">{conteo[nivel]}</span><span aria-hidden="true"><Tr k={corto} /></span>
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">{filtro ? t('chk.mostrando', { n: conteo[filtro], total: resp.chakras.length }) : ''}</p>
        </>
      )}

      {c && (
        <section aria-labelledby="chk-detalle" className="flex flex-col gap-3 rounded-r-3 border border-hair bg-surface p-4 shadow-[0_1px_3px_rgb(20_32_43/.08)]">
          <div key={c.id} className="fade-in flex flex-col gap-3">
            <div>
              <h2 id="chk-detalle" className="text-fs-1 font-extrabold"><Tr k="chk.nombre" p={{ n: c.numero }} /></h2>
              <p className="m-0 text-ink-2"><Tr k="chk.cultivo.etapa" p={{ cultivo: t(`cultivo.${c.cultivo}`), etapa: t(c.etapaClave) }} /></p>
            </div>
            <p className={`m-0 flex items-center gap-2 rounded-r-2 border px-3 py-2 text-fs-2 font-extrabold ${FRANJA[c.nivel]}`}>
              <Icon name={ICONO_NIVEL[c.nivel]} size="lg" /><Tr k={ACCION_NIVEL[c.nivel]} />
            </p>
            <p className="m-0 text-fs-1"><Tr k={c.motivo === 'agua' && c.valor === undefined && c.nivel !== 'bajo' && c.nivel !== 'sin_dato' ? `${c.accionClave}.sin` : c.accionClave} p={{ valor: c.valor ?? 0, cultivo: t(`cultivo.${c.cultivo}`).toLowerCase() }} /></p>
            <a href={href('/comparar')} className="press inline-flex min-h-tap items-center justify-center self-start rounded-r-2 bg-brand px-4 font-bold text-white no-underline"><Tr k="chk.comparar" /></a>
            <p className="m-0 text-ink-2"><b className="text-ink"><Tr k="chk.porque" />.</b> <Tr k={c.porQueClave} /></p>
            {c.fuentes.length > 0 && <div className="flex flex-wrap gap-2">{c.fuentes.map((f) => <SourceChip key={f} fuente={f} />)}</div>}
          </div>
        </section>
      )}

      <details className="group rounded-r-3 bg-surface px-4 shadow-[0_1px_3px_rgb(20_32_43/.08)]">
        <summary className="press flex min-h-11 cursor-pointer items-center justify-between gap-2 font-extrabold"><Tr k="chk.leg.titulo" /><Icon name="chev" size="sm" className="chev group-open:rotate-180" /></summary>
        <div className="flex flex-col gap-3 pb-4 pt-2">
          <p className="m-0 text-ink-2"><Tr k="chk.intro" /></p>
          <p className="m-0 text-ink-2"><Tr k="scale" /></p>
          {!resp.esDatoDeEjemplo && <p className="m-0 text-ink-2"><Tr k="chk.demo" /></p>}
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {LEYENDA.map(({ nivel, cls }) => (
              <li key={nivel}><span className={`lv ${cls}`}><Icon name={ICONO_NIVEL[nivel]} size="sm" /><Tr k={ACCION_NIVEL[nivel]} /></span></li>
            ))}
          </ul>
          <p className="m-0 text-ink-2"><Tr k="chk.leg.altura" /></p>
        </div>
      </details>
    </>
  )
}
