import { describe, expect, it } from 'vitest'
import data from '@/fixtures/chakras.json'
import es from '@/i18n/es.json'
import en from '@/i18n/en.json'
import { contarPorNivel, masUrgente, porFilas } from './chakras'
import type { RespuestaChakras } from '@/types'

const resp = data as RespuestaChakras

describe('chakras', () => {
  it('cuenta 2 alto, 3 medio, 6 bajo, 1 sin dato', () => {
    expect(contarPorNivel(resp.chakras)).toEqual({ alto: 2, medio: 3, bajo: 6, sin_dato: 1 })
  })
  it('la más urgente es la roja con más agua faltante', () => {
    expect(masUrgente(resp.chakras)?.numero).toBe(1)
  })
  it('sin rojas, gana la amarilla; lista vacía no rompe', () => {
    expect(masUrgente(resp.chakras.filter((c) => c.nivel !== 'alto'))?.nivel).toBe('medio')
    expect(masUrgente([])).toBeUndefined()
  })
  it('ordena por filas y no muta', () => {
    const rev = [...resp.chakras].reverse()
    expect(porFilas(rev).map((c) => c.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
    expect(rev[0].numero).toBe(12)
  })
  it('no usa SMAP y la rejilla coincide con las filas y columnas', () => {
    expect(resp.chakras.every((c) => !c.fuentes.includes('SMAP'))).toBe(true)
    expect(resp.chakras).toHaveLength(resp.filas * resp.columnas)
    expect(new Set(resp.chakras.map((c) => `${c.fila},${c.columna}`)).size).toBe(resp.chakras.length)
  })
  it('toda clave i18n del fixture existe en es y en en', () => {
    const claves = resp.chakras.flatMap((c) => [c.etapaClave, c.accionClave, c.porQueClave])
    for (const k of claves) {
      expect(k in es, `es: ${k}`).toBe(true)
      expect(k in en, `en: ${k}`).toBe(true)
    }
  })
  it('es y en tienen las mismas claves chk.*', () => {
    const pick = (d: Record<string, string>) => Object.keys(d).filter((k) => k.startsWith('chk.')).sort()
    expect(pick(en)).toEqual(pick(es))
  })
})
