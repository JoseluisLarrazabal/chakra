import type { IconName } from '@/components/Icon'
import type { Chakra, NivelRiesgo } from '@/types'

/** Menor número = más urgente. Sin dato pesa más que "bajo": hay que preguntar a un técnico. */
const URGENCIA: Record<NivelRiesgo, number> = { alto: 0, medio: 1, sin_dato: 2, bajo: 3 }

export function contarPorNivel(chakras: readonly Chakra[]): Record<NivelRiesgo, number> {
  const n: Record<NivelRiesgo, number> = { alto: 0, medio: 0, bajo: 0, sin_dato: 0 }
  for (const c of chakras) n[c.nivel]++
  return n
}

/** La más urgente: por nivel, luego mayor `valor`, luego menor número. Lista vacía: undefined. */
export function masUrgente(chakras: readonly Chakra[]): Chakra | undefined {
  return [...chakras].sort(
    (a, b) => URGENCIA[a.nivel] - URGENCIA[b.nivel] || (b.valor ?? 0) - (a.valor ?? 0) || a.numero - b.numero,
  )[0]
}

/** Orden de lectura y de tabulación: por filas. */
export const porFilas = (chakras: readonly Chakra[]): Chakra[] =>
  [...chakras].sort((a, b) => a.fila - b.fila || a.columna - b.columna)

export const ICONO_NIVEL: Record<NivelRiesgo, IconName> = { bajo: 'check', medio: 'warn', alto: 'stop', sin_dato: 'help' }
export const ACCION_NIVEL: Record<NivelRiesgo, string> = { bajo: 'chk.accion.bajo', medio: 'chk.accion.medio', alto: 'chk.accion.alto', sin_dato: 'chk.accion.sin' }
