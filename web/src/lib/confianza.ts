import type { RespuestaConfianza } from '@/types'

type Punto = RespuestaConfianza['serie'][number]

export type Categoria = 'seco' | 'normal' | 'humedo'

/** Percentil p (0..1) sin interpolar: el valor ordenado en la posición floor(p·(n-1)). */
export function percentil(valores: number[], p: number): number {
  const s = [...valores].sort((a, b) => a - b)
  return s[Math.floor(p * (s.length - 1))]
}

/** Categoría por terciles de la propia línea: seco ≤ P33, húmedo ≥ P67, normal en medio (con empate gana seco). */
function clasificador(valores: number[]): ((v: number) => Categoria) | null {
  const bajo = percentil(valores, 1 / 3)
  const alto = percentil(valores, 2 / 3)
  if (bajo === alto) return null // línea que no varía: no hay terciles
  return (v) => (v <= bajo ? 'seco' : v >= alto ? 'humedo' : 'normal')
}

/** Semanas en que modelo y referencia caen en la misma categoría (cada línea con sus terciles), sobre 10. null sin datos o si una línea no varía. */
export function aciertosDeCada10(serie: Punto[]): number | null {
  if (!serie.length) return null
  const cm = clasificador(serie.map((p) => p.modelo))
  const cs = clasificador(serie.map((p) => p.satelite))
  if (!cm || !cs) return null
  const ok = serie.filter((p) => cm(p.modelo) === cs(p.satelite)).length
  // floor: redondear hacia arriba diría "10 de cada 10" con 25 de 26 semanas
  return Math.floor((10 * ok) / serie.length)
}

/** Índices de las semanas que llevan rótulo en el eje X: como mucho `max`, repartidos de punta a punta. */
export function indicesRotulos(n: number, max: number): number[] {
  if (n < 1) return []
  const k = Math.min(max, n)
  if (k === 1) return [0]
  return Array.from({ length: k }, (_, j) => Math.round((j * (n - 1)) / (k - 1)))
}

/** Correlación de Pearson entre modelo y satélite. null con menos de 2 puntos o si una línea no varía. */
export function correlacion(serie: Punto[]): number | null {
  const n = serie.length
  if (n < 2) return null
  const mm = serie.reduce((a, p) => a + p.modelo, 0) / n
  const ms = serie.reduce((a, p) => a + p.satelite, 0) / n
  let cov = 0, vm = 0, vs = 0
  for (const p of serie) {
    cov += (p.modelo - mm) * (p.satelite - ms)
    vm += (p.modelo - mm) ** 2
    vs += (p.satelite - ms) ** 2
  }
  return vm === 0 || vs === 0 ? null : cov / Math.sqrt(vm * vs)
}

/** Error típico (RMSE) en puntos de humedad. */
export function errorTipico(serie: Punto[]): number | null {
  if (!serie.length) return null
  return Math.sqrt(serie.reduce((a, p) => a + (p.modelo - p.satelite) ** 2, 0) / serie.length)
}
