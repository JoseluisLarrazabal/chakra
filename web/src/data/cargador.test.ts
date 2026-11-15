import { describe, expect, it } from 'vitest'
import estrategias from '@/fixtures/estrategias.json'
import chakras from '@/fixtures/chakras.json'
import confianza from '@/fixtures/confianza.json'
import es from '@/i18n/es.json'
import en from '@/i18n/en.json'
import type { Estrategia, RespuestaChakras, RespuestaConfianza, RespuestaEstrategias } from '@/types'
import { archivosGenerados } from './index'
import { crearCargador, zonaPorDefecto } from './cargador'

const fx = { estrategias: estrategias as RespuestaEstrategias, chakras: chakras as RespuestaChakras, confianza: confianza as RespuestaConfianza }
const falso = (zona: string) => ({ default: { ...fx.estrategias, zona } })

describe('crearCargador', () => {
  it('sin archivos generados: una zona y los fixtures', () => {
    const c = crearCargador({}, fx)
    expect(c.zonasDisponibles()).toEqual([{ id: 'ejemplo', nombre: fx.estrategias.zona }])
    expect(c.cargarEstrategias('ejemplo')).toBe(fx.estrategias)
    expect(c.cargarChakras('ejemplo')).toBe(fx.chakras)
    expect(c.cargarConfianza('ejemplo')).toBe(fx.confianza)
  })
  it('con archivos: lista las zonas y devuelve los de la zona pedida', () => {
    const c = crearCargador({ './estrategias_la_maica.json': falso('La Maica'), './estrategias_distrito_9.json': falso('Distrito 9') }, fx)
    expect(c.zonasDisponibles()).toEqual([{ id: 'la_maica', nombre: 'La Maica' }, { id: 'distrito_9', nombre: 'Distrito 9' }])
    expect(c.cargarEstrategias('distrito_9').zona).toBe('Distrito 9')
  })
  it('orden: la zona por defecto primero y el resto por nombre numérico', () => {
    const c = crearCargador({ './estrategias_distrito_13.json': falso('Distrito 13'), './estrategias_distrito_9.json': falso('Distrito 9'), './estrategias_la_maica.json': falso('La Maica') }, fx)
    expect(c.zonasDisponibles().map((z) => z.nombre)).toEqual(['La Maica', 'Distrito 9', 'Distrito 13'])
  })
  it('orden sin la zona por defecto: Distrito 9 antes que Distrito 13', () => {
    const c = crearCargador({ './estrategias_distrito_13.json': falso('Distrito 13'), './estrategias_distrito_9.json': falso('Distrito 9') }, fx)
    expect(c.zonasDisponibles().map((z) => z.nombre)).toEqual(['Distrito 9', 'Distrito 13'])
  })
  it('zona sin archivo de chakras o confianza cae al fixture', () => {
    const c = crearCargador({ './estrategias_la_maica.json': falso('La Maica') }, fx)
    expect(c.cargarChakras('la_maica')).toBe(fx.chakras)
    expect(c.cargarConfianza('la_maica')).toBe(fx.confianza)
  })
  it('usa chakras generados si existen', () => {
    const otro = { ...fx.chakras, zona: 'X' }
    const c = crearCargador({ './estrategias_a.json': falso('A'), './chakras_a.json': { default: otro } }, fx)
    expect(c.cargarChakras('a')).toBe(otro)
  })
})

describe('zonaPorDefecto', () => {
  it('prefiere La Maica y si no está usa la primera', () => {
    expect(zonaPorDefecto([{ id: 'distrito_13', nombre: 'a' }, { id: 'la_maica', nombre: 'b' }])).toBe('la_maica')
    expect(zonaPorDefecto([{ id: 'distrito_13', nombre: 'a' }, { id: 'distrito_9', nombre: 'b' }])).toBe('distrito_13')
  })
})

const CLAVES_EST = ['v.mejor', 'v.agua', 'v.helada', 'v.suelo', 'v.pareja', 'pq.mejor', 'pq.agua', 'pq.helada', 'pq.suelo', 'pq.pareja',
  'ben.leguminosa', 'ben.cubierto', 'ben.simple', 'ns.general', 'tec.general', 'nd.suelo', 'fr.bajo', 'fr.medio', 'fr.alto', 'fr.sin_dato',
  'src.balance', 'src.calendario'].map((k) => `est.${k}`).concat('zone.pick')

describe('diccionarios', () => {
  it.each(CLAVES_EST)('%s existe en es y en', (k) => {
    expect((es as Record<string, string>)[k]).toBeTruthy()
    expect((en as Record<string, string>)[k]).toBeTruthy()
  })
  it('las claves de texto de los JSON generados existen en es.json', () => {
    const faltan: string[] = []
    for (const [f, m] of Object.entries(archivosGenerados)) {
      const json = ((m as { default?: unknown }).default ?? m) as Partial<RespuestaEstrategias>
      for (const e of (json.estrategias ?? []) as Estrategia[]) {
        const claves = [...Object.values(e.textos ?? {}), e.helada?.notaClave, e.sinDatoClave,
          ...(e.evidencia ?? []).flatMap((x) => [x.textoClave, x.fuenteDetalleClave])]
        for (const k of claves) if (k && !(k in es)) faltan.push(`${f}: ${k}`)
      }
    }
    expect(faltan).toEqual([])
  })
  it('las claves de los chakras_*.json generados existen en es.json', () => {
    const faltan: string[] = []
    for (const [f, m] of Object.entries(archivosGenerados)) {
      if (!/chakras_.+\.json$/.test(f)) continue
      const json = ((m as { default?: unknown }).default ?? m) as Partial<RespuestaChakras>
      for (const c of json.chakras ?? []) {
        for (const k of [c.etapaClave, c.accionClave, c.porQueClave]) if (k && !(k in es)) faltan.push(`${f}: ${k}`)
      }
    }
    expect(faltan).toEqual([])
  })
})
