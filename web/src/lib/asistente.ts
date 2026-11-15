import type { Lang } from '@/i18n'
import type { NivelRiesgo, RespuestaChakras, RespuestaConfianza, RespuestaEstrategias, TipoAnio } from '@/types'
import { ACCION_NIVEL, claveAccion } from './chakras'
import { aciertosDeCada10, correlacion, errorTipico } from './confianza'

type T = (key: string, params?: Record<string, string | number>) => string
export interface Mensaje { role: 'user' | 'assistant'; content: string }
export type Respuesta = { texto: string } | { error: 'sin_configurar' | 'vacio' | 'limite' | 'red' }

const NIVEL: Record<NivelRiesgo, string> = { bajo: 'lvl.bajo', medio: 'lvl.medio', alto: 'lvl.alto', sin_dato: 'lvl.sin' }
const ANIOS: TipoAnio[] = ['seco', 'normal', 'lluvioso']

/** Texto compacto `clave: valor` con lo que la app tiene cargado para la zona; ya traducido, sin claves crudas. */
export function construirContexto(e: RespuestaEstrategias, c: RespuestaChakras, v: RespuestaConfianza, t: T): string {
  const nivel = (n: NivelRiesgo) => t(NIVEL[n])
  const L: string[] = [`zona: ${e.zona}`, `ultimo dato de las rotaciones: ${e.ultimoDato}`, `dato de ejemplo: ${e.esDatoDeEjemplo ? 'si' : 'no'}`, '', 'ROTACIONES']
  for (const s of e.estrategias) {
    const cult = s.cultivos.map((x) => `${t(`cultivo.${x.cultivo}`)} (${t(`mes.${x.mesDesde}`)}-${t(`mes.${x.mesHasta}`)})`).join(', ')
    const agua = ANIOS.flatMap((a) => (s.agua[a] ? [`${t(`anio.${a}`)} ${s.agua[a].faltaAguaMm} mm (riesgo ${nivel(s.agua[a].nivel)})`] : [])).join('; ')
    L.push(`rotacion ${s.letra}: actual: ${s.esActual ? 'si' : 'no'}; cultivos: ${cult}; falta de agua: ${agua || 'sin dato'}; riesgo de helada: ${nivel(s.helada.nivel)}; meses sin cultivo: ${s.suelo.mesesSinCultivo}`)
  }
  L.push('', 'CHAKRAS', `ultimo dato de las chakras: ${c.ultimoDato}`)
  for (const k of c.chakras) {
    L.push(`chakra ${k.numero}: ${t(`cultivo.${k.cultivo}`)}, ${t(k.etapaClave)}; riesgo: ${nivel(k.nivel)}; aviso: ${t(ACCION_NIVEL[k.nivel])}; que hacer: ${t(claveAccion(k), { valor: k.valor ?? 0 })}; motivo: ${t(k.porQueClave)}`)
  }
  const n = v.serie.length
  const ac = aciertosDeCada10(v.serie), r = correlacion(v.serie), rmse = errorTipico(v.serie)
  L.push('', 'VALIDACION', `comparacion: modelo de CHAKRA frente a ${t(`conf.serie.${v.fuenteValidacion}`)} (${v.fuenteValidacion}); no hay mediciones en campo`, `semanas comparadas: ${n}`, `coincidencia: ${ac === null ? 'sin dato' : `${ac} de cada 10 semanas`}`, `que significa coincidir: ${t('conf.explica')}`,
    `correlacion: ${r === null ? 'sin dato' : r.toFixed(2)}`, `error tipico: ${rmse === null ? 'sin dato' : `${rmse.toFixed(1)} puntos de porcentaje de agua en el suelo (no son mm)`}`, '', 'LIMITES CONOCIDOS')
  for (let i = 1; i <= 6; i++) L.push(`- ${t(`conf.no.${i}`)}`)
  return L.join('\n')
}

/** ¿La entrada actual del historial es la que se empujó al abrir el panel? */
export function esEntradaAsistente(state: unknown): boolean {
  return typeof state === 'object' && state !== null && (state as { asistente?: unknown }).asistente === true
}

/** La API exige que el primer mensaje sea del usuario: tras recortar se descarta lo que sobre al inicio. */
export function recortarHistorial(mensajes: Mensaje[], max = 8): Mensaje[] {
  const r = mensajes.slice(-max)
  while (r.length && r[0].role !== 'user') r.shift()
  return r
}

export async function preguntar(lang: Lang, contexto: string, mensajes: Mensaje[]): Promise<Respuesta> {
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, contexto, mensajes }) })
    if (r.status === 429) return { error: 'limite' }
    const d = (await r.json()) as { texto?: unknown; error?: unknown }
    if (r.ok && typeof d.texto === 'string') return { texto: d.texto }
    if (d.error === 'sin_configurar' || d.error === 'vacio') return { error: d.error }
    return { error: 'red' }
  } catch {
    return { error: 'red' }
  }
}
