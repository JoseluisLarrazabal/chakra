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

/** Meses 1-12 con riesgo. Helada solo en meses con cultivo sembrado. */
export interface RiesgosMes {
  helada: number[]
  /** Falta de agua en año seco. */
  faltaAguaSeco: number[]
}

export interface Estrategia {
  id: string
  letra: 'A' | 'B' | 'C'
  esActual: boolean
  /** 1 = mejor posicionada según las prioridades del agricultor. */
  posicion: 1 | 2 | 3
  cultivos: TramoCultivo[]
  riesgosMes: RiesgosMes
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

export type FuenteValidacion = 'SMAP' | 'GWETROOT'

export interface RespuestaConfianza {
  zona: string
  /** ISO 8601 (AAAA-MM-DD). */
  ultimoDato: string
  esDatoDeEjemplo: boolean
  /** SMAP: el satélite mide la humedad. GWETROOT: estimación de un modelo de la NASA (plan B, comparación más débil). */
  fuenteValidacion: FuenteValidacion
  /** Semanas, de cada 10, en que modelo y satélite coinciden en seco/normal/húmedo. */
  aciertosDeCada10: number
  /** Pearson, -1 a 1. */
  correlacion: number
  /** RMSE en puntos de humedad volumétrica (%). */
  errorTipico: number
  semanas: number
  periodo: { desde: string; hasta: string }
  /** Humedad volumétrica del suelo (%), una fila por semana. */
  serie: { fecha: string; modelo: number; satelite: number }[]
}

export type MotivoChakra = 'agua' | 'helada' | 'suelo'

/** Una chakra del agricultor. El clima es de la zona (~10 km); el nivel cambia por cultivo y etapa. */
export interface Chakra {
  id: string
  /** Número visible, 1..n por filas. */
  numero: number
  /** 0-based. */
  fila: number
  columna: number
  cultivo: CultivoId
  /** Clave i18n de la etapa ("en flor"). */
  etapaClave: string
  nivel: NivelRiesgo
  motivo: MotivoChakra
  /** Clave i18n de qué hacer; admite {valor}. */
  accionClave: string
  /** Clave i18n del porqué. */
  porQueClave: string
  /** Número del motivo (mm de agua que faltan). */
  valor?: number
  /** Nunca SMAP en esta vista. */
  fuentes: FuenteNasa[]
}

export interface RespuestaChakras {
  zona: string
  /** ISO 8601 (AAAA-MM-DD). */
  ultimoDato: string
  esDatoDeEjemplo: boolean
  filas: number
  columnas: number
  chakras: Chakra[]
}
