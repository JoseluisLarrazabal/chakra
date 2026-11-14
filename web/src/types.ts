// Propuesta de contrato con el backend. Los textos NO viajan en el contrato:
// el backend manda códigos y números; las cadenas viven en los diccionarios i18n.

export type NivelRiesgo = 'bajo' | 'medio' | 'alto' | 'sin_dato'
export type TipoAnio = 'seco' | 'normal' | 'lluvioso'
export type FuenteNasa = 'SMAP' | 'IMERG' | 'POWER'
export type CultivoId = 'maiz' | 'papa' | 'haba' | 'arveja' | 'sin_cultivo'
export type Prioridad = 'agua' | 'ingreso' | 'suelo'

/** Meses 1-12. El año agrícola va de julio a junio. */
export interface TramoCultivo {
  cultivo: CultivoId
  mesDesde: number
  mesHasta: number
}

export interface IndicadorAgua {
  nivel: NivelRiesgo
  faltaAguaMm: number
}

export interface IndicadorHelada {
  nivel: NivelRiesgo
  /** Clave i18n de la nota de una frase. */
  notaClave: string
}

export interface IndicadorSuelo {
  nivel: NivelRiesgo
  mesesSinCultivo: number
}

export interface Evidencia {
  /** Clave i18n con parámetro {valor}. */
  textoClave: string
  valor: number
  /** Fuentes NASA del dato; vacío si no proviene de un dato satelital. */
  fuentes: FuenteNasa[]
  /** Clave i18n de cómo se obtuvo el dato. */
  fuenteDetalleClave: string
}

export interface Estrategia {
  id: string
  letra: 'A' | 'B' | 'C'
  esActual: boolean
  /** 1 = mejor posicionada según las prioridades del agricultor. */
  posicion: 1 | 2 | 3
  cultivos: TramoCultivo[]
  /** Falta de agua por tipo de año; si falta el tipo de año, no hay dato de ejemplo. */
  agua: Partial<Record<TipoAnio, IndicadorAgua>>
  helada: IndicadorHelada
  suelo: IndicadorSuelo
  evidencia: Evidencia[]
  /** Claves i18n de los textos de la tarjeta. */
  textos: {
    veredicto: string
    porQue: string
    beneficio: string
    noSabemos: string
    tecnico: string
  }
  /** Clave i18n del aviso de "sin dato" propio de la estrategia, si lo hay. */
  sinDatoClave?: string
}

export interface RespuestaEstrategias {
  zona: string
  /** ISO 8601 (AAAA-MM-DD). */
  ultimoDato: string
  esDatoDeEjemplo: boolean
  prioridades: Prioridad[]
  estrategias: Estrategia[]
}
