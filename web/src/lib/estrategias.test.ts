import { describe, expect, it } from 'vitest'
import data from '@/fixtures/estrategias.json'
import { ordenarPorPosicion } from './estrategias'
import { idiomaInicial, t, translate } from '@/i18n'
import type { Estrategia } from '@/types'

describe('ordenarPorPosicion', () => {
  it('ordena las tarjetas por posición y no muta la entrada', () => {
    const xs = data.estrategias as Estrategia[]
    const antes = xs.map((e) => e.id)
    expect(ordenarPorPosicion(xs).map((e) => e.id)).toEqual(['B', 'A', 'C'])
    expect(xs.map((e) => e.id)).toEqual(antes)
  })
})

describe('t()', () => {
  it('usa la traducción propia de quechua y no marca caída', () => {
    expect(translate('qu', 'nav.comparar')).toEqual({ text: 'Tinkuchiy', fallback: false })
  })
  it('clave ausente en qu cae a es y avisa', () => {
    expect(translate('qu', 'aviso.tecnico')).toEqual({ text: 'Revise con un técnico local', fallback: true })
  })
  it('clave inexistente devuelve la clave', () => {
    expect(t('es', 'no.existe')).toBe('no.existe')
  })
  it('interpola parámetros y claves anidadas', () => {
    expect(t('es', 'rank', { n: 2, total: 3 })).toBe('Para sus prioridades: 2.º de 3')
    expect(t('en', 'zone', { zona: 'La Maica' })).toBe('Zone: La Maica')
  })
  it('toda clave de qu existe en es', async () => {
    const [es, qu] = await Promise.all([import('@/i18n/es.json'), import('@/i18n/qu.json')])
    expect(Object.keys(qu.default).filter((k) => !(k in es.default))).toEqual([])
  })
  it('en y es tienen las mismas claves', async () => {
    const [es, en] = await Promise.all([import('@/i18n/es.json'), import('@/i18n/en.json')])
    expect(Object.keys(en.default).sort()).toEqual(Object.keys(es.default).sort())
  })
})

describe('fixture', () => {
  it('toda clave i18n referenciada existe en es.json', async () => {
    const es = (await import('@/i18n/es.json')).default as Record<string, string>
    const claves = (data.estrategias as Estrategia[]).flatMap((e) => [
      ...Object.values(e.textos), e.helada.notaClave, e.sinDatoClave,
      ...e.evidencia.flatMap((v) => [v.textoClave, v.fuenteDetalleClave]),
    ]).filter((k): k is string => !!k)
    expect(claves.filter((k) => !(k in es))).toEqual([])
    for (const tipo of ['seco', 'normal', 'lluvioso']) expect(es).toHaveProperty(`water.note.${tipo}`)
  })
  it('ev.suelo tiene variante singular', () => {
    expect(t('es', 'ev.suelo.1')).toBe('1 mes de tierra sin cultivo')
    expect(t('en', 'ev.suelo.1')).toBe('1 month of bare soil')
  })
})

describe('idiomaInicial', () => {
  it('?lang válido gana sobre el guardado', () => {
    expect(idiomaInicial('?lang=en', 'qu')).toBe('en')
  })
  it('?lang inválido se ignora', () => {
    expect(idiomaInicial('?lang=fr', 'qu')).toBe('qu')
    expect(idiomaInicial('?lang=fr', null)).toBe('es')
  })
  it('sin parámetro: guardado, o español por defecto', () => {
    expect(idiomaInicial('', 'en')).toBe('en')
    expect(idiomaInicial('', null)).toBe('es')
    expect(idiomaInicial('', 'xx')).toBe('es')
  })
})
