import type { RespuestaChakras, RespuestaConfianza, RespuestaEstrategias } from '@/types'

export type Archivos = Record<string, unknown>
export interface Zona { id: string; nombre: string }
export interface Fixtures { estrategias: RespuestaEstrategias; chakras: RespuestaChakras; confianza: RespuestaConfianza }

/** Los módulos de `import.meta.glob` traen `{ default }`; un mapa de prueba puede traer el JSON directo. */
const contenido = <T>(m: unknown): T => ((m as { default?: T })?.default ?? m) as T
const buscar = <T>(archivos: Archivos, prefijo: string, zonaId: string): T | undefined => {
  const clave = Object.keys(archivos).find((k) => k.endsWith(`/${prefijo}_${zonaId}.json`) || k === `${prefijo}_${zonaId}.json`)
  return clave === undefined ? undefined : contenido<T>(archivos[clave])
}

const ZONA_POR_DEFECTO = 'la_maica'
/** La Maica si está disponible; si no, la primera. */
export const zonaPorDefecto = (zonas: Zona[]): string => (zonas.find((z) => z.id === ZONA_POR_DEFECTO) ?? zonas[0]).id

export function crearCargador(archivos: Archivos, fx: Fixtures) {
  const zonas: Zona[] = []
  for (const k of Object.keys(archivos)) {
    const m = /(?:^|\/)estrategias_(.+)\.json$/.exec(k)
    if (m) zonas.push({ id: m[1], nombre: contenido<RespuestaEstrategias>(archivos[k]).zona })
  }
  // La zona por defecto primero; el resto por nombre con orden numérico (Distrito 9 antes que Distrito 13).
  zonas.sort((a, b) => Number(b.id === ZONA_POR_DEFECTO) - Number(a.id === ZONA_POR_DEFECTO) || a.nombre.localeCompare(b.nombre, 'es', { numeric: true }))
  return {
    zonasDisponibles: (): Zona[] => (zonas.length ? zonas : [{ id: 'ejemplo', nombre: fx.estrategias.zona }]),
    cargarEstrategias: (z: string) => buscar<RespuestaEstrategias>(archivos, 'estrategias', z) ?? fx.estrategias,
    cargarChakras: (z: string) => buscar<RespuestaChakras>(archivos, 'chakras', z) ?? fx.chakras,
    cargarConfianza: (z: string) => buscar<RespuestaConfianza>(archivos, 'confianza', z) ?? fx.confianza,
  }
}
