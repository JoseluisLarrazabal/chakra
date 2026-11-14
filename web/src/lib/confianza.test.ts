import { describe, expect, it } from 'vitest'
import data from '@/fixtures/confianza.json'
import { aciertosDeCada10, correlacion, errorTipico } from './confianza'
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
    const s = Array.from({ length: 26 }, (_, i) => ({ fecha: String(i), modelo: 20, satelite: i === 0 ? 10 : 20 }))
    expect(aciertosDeCada10(s)).toBe(9)
  })
  it('calcula casos conocidos', () => {
    const s = [{ fecha: 'a', modelo: 10, satelite: 12 }, { fecha: 'b', modelo: 30, satelite: 28 }, { fecha: 'c', modelo: 20, satelite: 10 }]
    expect(aciertosDeCada10(s)).toBe(6)
    expect(errorTipico([{ fecha: 'a', modelo: 10, satelite: 12 }])).toBe(2)
    expect(correlacion([{ fecha: 'a', modelo: 1, satelite: 2 }, { fecha: 'b', modelo: 2, satelite: 4 }])).toBeCloseTo(1)
  })
  it('los dos casos de fuente tienen titular distinto', () => {
    expect(t('es', 'conf.titular.SMAP', { n: 8 })).not.toBe(t('es', 'conf.titular.GWETROOT', { n: 8 }))
    expect(t('es', 'conf.titular.GWETROOT', { n: 8 })).toContain('estimación')
  })
})
