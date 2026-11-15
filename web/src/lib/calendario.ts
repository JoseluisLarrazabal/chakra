import type { CultivoId, TramoCultivo } from '@/types'

/** Año agrícola: julio (fila 0) a junio (fila 11). */
export const MESES_ANIO = [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6] as const

/** Mes de calendario 1-12 -> fila 0-11 del año agrícola. */
export const filaDeMes = (mes: number): number => (mes + 5) % 12

const esMes = (m: number): boolean => Number.isInteger(m) && m >= 1 && m <= 12

export interface Segmento {
  cultivo: CultivoId
  /** Fila inicial 0-11 (0 = julio). */
  fila: number
  largo: number
  /** Meses de calendario 1-12 del primer y último mes del segmento. */
  mesDesde: number
  mesHasta: number
}

/**
 * Parte los tramos en segmentos contiguos dentro del año agrícola (julio a junio).
 * Un tramo que cruza el corte de junio a julio da dos segmentos. Los meses sin tramo
 * quedan como `sin_cultivo`. Si dos tramos se solapan, gana el último.
 */
export function segmentosAnio(tramos: readonly TramoCultivo[]): Segmento[] {
  const filas: CultivoId[] = Array(12).fill('sin_cultivo')
  for (const t of tramos) {
    if (!esMes(t.mesDesde) || !esMes(t.mesHasta)) continue
    const n = ((t.mesHasta - t.mesDesde + 12) % 12) + 1
    for (let i = 0; i < n; i++) filas[filaDeMes(((t.mesDesde - 1 + i) % 12) + 1)] = t.cultivo
  }
  const out: Segmento[] = []
  filas.forEach((cultivo, fila) => {
    const ult = out[out.length - 1]
    if (ult && ult.cultivo === cultivo) {
      ult.largo++
      ult.mesHasta = MESES_ANIO[fila]
    } else out.push({ cultivo, fila, largo: 1, mesDesde: MESES_ANIO[fila], mesHasta: MESES_ANIO[fila] })
  })
  return out
}

/** Tramos reales con cultivo (sin `sin_cultivo`), con su mes de inicio y fin: para la lista de lector de pantalla. */
export const tramosSembrados = (tramos: readonly TramoCultivo[]): TramoCultivo[] => tramos.filter((t) => t.cultivo !== 'sin_cultivo')

/** Meses de riesgo (1-12) -> tramos contiguos de filas, para dibujar las franjas. */
export function rangosDeMeses(meses: readonly number[]): { fila: number; largo: number }[] {
  const set = new Set(meses.filter(esMes).map(filaDeMes))
  const out: { fila: number; largo: number }[] = []
  for (let f = 0; f < 12; f++) {
    if (!set.has(f)) continue
    const ult = out[out.length - 1]
    if (ult && ult.fila + ult.largo === f) ult.largo++
    else out.push({ fila: f, largo: 1 })
  }
  return out
}
