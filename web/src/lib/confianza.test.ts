import { describe, expect, it } from 'vitest'
import data from '@/fixtures/confianza.json'
import { aciertosDeCada10, correlacion, errorTipico, indicesRotulos, percentil } from './confianza'
import type { RespuestaConfianza } from '@/types'
import { t } from '@/i18n'

const r = data as RespuestaConfianza

describe('resumen del fixture de confianza', () => {
  it('es coherente con la serie', () => {
    expect(r.periodo).toEqual({ desde: r.serie[0].fecha, hasta: r.serie.at(-1)!.fecha })
  })
  it('casos límite devuelven null y no NaN', () => {
    const uno = [{ fecha: 'a', modelo: 10, satelite: 12 }]
    const cte = [{ fecha: 'a', modelo: 10, satelite: 12 }, { fecha: 'b', modelo: 10, satelite: 14 }]
    expect([aciertosDeCada10([]), correlacion([]), errorTipico([])]).toEqual([null, null, null])
    expect(correlacion(uno)).toBeNull()
    expect(correlacion(cte)).toBeNull()
  })
  it('aciertos redondea hacia abajo: 25 de 26 no es 10 de cada 10', () => {
    const m = Array.from({ length: 26 }, (_, i) => i)
    const s = m.map((x, i) => ({ fecha: String(i), modelo: x, satelite: i === 0 ? 9 : x }))
    expect(aciertosDeCada10(s)).toBe(9)
  })
  it('rótulos del eje: pocos, de punta a punta, para 156 y 26 semanas', () => {
    for (const n of [156, 26]) {
      const r = indicesRotulos(n, 4)
      expect(r.length).toBeLessThanOrEqual(5)
      expect(r[0]).toBe(0)
      expect(r.at(-1)).toBe(n - 1)
    }
    expect(indicesRotulos(156, 4)).toEqual([0, 52, 103, 155])
    expect(indicesRotulos(0, 4)).toEqual([])
    expect(indicesRotulos(1, 4)).toEqual([0])
  })
  it('percentil: valor ordenado en floor(p·(n-1)), sin mutar la entrada', () => {
    const v = [9, 1, 5, 3, 7, 2]
    expect(percentil(v, 1 / 3)).toBe(2) // n=6: índice floor(5/3)=1
    expect(percentil(v, 2 / 3)).toBe(5) // índice floor(10/3)=3
    expect(v).toEqual([9, 1, 5, 3, 7, 2])
    expect(percentil([4], 0.5)).toBe(4)
  })
  it('terciles por línea: una referencia en otra escala coincide igual', () => {
    const m = [10, 12, 14, 16, 18, 20, 22, 24, 25]
    const s = m.map((x) => x * 3 + 100) // misma forma, otra escala
    expect(aciertosDeCada10(m.map((x, i) => ({ fecha: String(i), modelo: x, satelite: s[i] })))).toBe(10)
  })
  it('línea que no varía (constante o un solo punto): null, no 10 de cada 10', () => {
    expect(aciertosDeCada10([0, 1, 2].map((i) => ({ fecha: String(i), modelo: 5, satelite: 9 })))).toBeNull()
    expect(aciertosDeCada10([{ fecha: 'a', modelo: 1, satelite: 2 }])).toBeNull()
    expect(aciertosDeCada10([])).toBeNull()
  })
  it('calcula casos conocidos', () => {
    // modelo: seco, húmedo, húmedo; satélite: húmedo, húmedo, seco -> coincide 1 de 3 -> floor(10/3)
    const s = [{ fecha: 'a', modelo: 10, satelite: 12 }, { fecha: 'b', modelo: 30, satelite: 28 }, { fecha: 'c', modelo: 20, satelite: 10 }]
    expect(aciertosDeCada10(s)).toBe(3)
    expect(errorTipico([{ fecha: 'a', modelo: 10, satelite: 12 }])).toBe(2)
    expect(correlacion([{ fecha: 'a', modelo: 1, satelite: 2 }, { fecha: 'b', modelo: 2, satelite: 4 }])).toBeCloseTo(1)
  })
  it('los dos casos de fuente tienen titular distinto', () => {
    expect(t('es', 'conf.titular.SMAP', { n: 8 })).not.toBe(t('es', 'conf.titular.GWETROOT', { n: 8 }))
    expect(t('es', 'conf.titular.GWETROOT', { n: 8 })).toContain('estimación')
  })
})
