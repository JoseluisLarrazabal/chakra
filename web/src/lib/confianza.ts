import type { RespuestaConfianza } from '@/types'

type Punto = RespuestaConfianza['serie'][number]

/** Umbrales de humedad volumétrica (%): por debajo, seco; por encima, húmedo. */
export const UMBRAL_SECO = 18
export const UMBRAL_HUMEDO = 26

export type Categoria = 'seco' | 'normal' | 'humedo'
export const categoria = (v: number): Categoria => (v < UMBRAL_SECO ? 'seco' : v > UMBRAL_HUMEDO ? 'humedo' : 'normal')

/** Semanas en que modelo y satélite caen en la misma categoría, sobre 10. */
export function aciertosDeCada10(serie: Punto[]): number {
  const ok = serie.filter((p) => categoria(p.modelo) === categoria(p.satelite)).length
  return Math.round((10 * ok) / serie.length)
}

/** Correlación de Pearson entre modelo y satélite. */
export function correlacion(serie: Punto[]): number {
  const n = serie.length
  const mm = serie.reduce((a, p) => a + p.modelo, 0) / n
  const ms = serie.reduce((a, p) => a + p.satelite, 0) / n
  let cov = 0, vm = 0, vs = 0
  for (const p of serie) {
    cov += (p.modelo - mm) * (p.satelite - ms)
    vm += (p.modelo - mm) ** 2
    vs += (p.satelite - ms) ** 2
  }
  return cov / Math.sqrt(vm * vs)
}

/** Error típico (RMSE) en puntos de humedad. */
export function errorTipico(serie: Punto[]): number {
  return Math.sqrt(serie.reduce((a, p) => a + (p.modelo - p.satelite) ** 2, 0) / serie.length)
}

export const redondear = (v: number, d: number): number => Math.round(v * 10 ** d) / 10 ** d
