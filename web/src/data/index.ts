import estrategias from '@/fixtures/estrategias.json'
import chakras from '@/fixtures/chakras.json'
import confianza from '@/fixtures/confianza.json'
import type { RespuestaChakras, RespuestaConfianza, RespuestaEstrategias } from '@/types'
import { crearCargador } from './cargador'

/** JSON generados por `engine/` (estrategias_<zona>.json, ...); sin ninguno, solo los fixtures. */
export const archivosGenerados = import.meta.glob('./*.json', { eager: true }) as Record<string, unknown>

export const { zonasDisponibles, cargarEstrategias, cargarChakras, cargarConfianza } = crearCargador(archivosGenerados, {
  estrategias: estrategias as RespuestaEstrategias,
  chakras: chakras as RespuestaChakras,
  confianza: confianza as RespuestaConfianza,
})
