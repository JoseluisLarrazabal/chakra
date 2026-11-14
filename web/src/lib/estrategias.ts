import type { Estrategia } from '@/types'

/** Mejor posicionada primero. No muta la entrada. */
export const ordenarPorPosicion = (xs: readonly Estrategia[]): Estrategia[] =>
  [...xs].sort((a, b) => a.posicion - b.posicion)
