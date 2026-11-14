import { describe, expect, it } from 'vitest'
import data from '@/fixtures/confianza.json'
import { aciertosDeCada10, correlacion, errorTipico, redondear } from './confianza'
import type { RespuestaConfianza } from '@/types'
import { t } from '@/i18n'

const r = data as RespuestaConfianza

describe('resumen del fixture de confianza', () => {
  it('es coherente con la serie', () => {
    expect(r.semanas).toBe(r.serie.length)
    expect(r.periodo).toEqual({ desde: r.serie[0].fecha, hasta: r.serie.at(-1)!.fecha })
    expect(r.aciertosDeCada10).toBe(aciertosDeCada10(r.serie))
    expect(r.correlacion).toBe(redondear(correlacion(r.serie), 2))
    expect(r.errorTipico).toBe(redondear(errorTipico(r.serie), 1))
  })
  it('calcula casos conocidos', () => {
    const s = [{ fecha: 'a', modelo: 10, satelite: 12 }, { fecha: 'b', modelo: 30, satelite: 28 }, { fecha: 'c', modelo: 20, satelite: 10 }]
    expect(aciertosDeCada10(s)).toBe(7)
    expect(errorTipico([{ fecha: 'a', modelo: 10, satelite: 12 }])).toBe(2)
    expect(correlacion([{ fecha: 'a', modelo: 1, satelite: 2 }, { fecha: 'b', modelo: 2, satelite: 4 }])).toBeCloseTo(1)
  })
  it('los dos casos de fuente tienen titular distinto', () => {
    expect(t('es', 'conf.titular.SMAP', { n: 8 })).not.toBe(t('es', 'conf.titular.GWETROOT', { n: 8 }))
    expect(t('es', 'conf.titular.GWETROOT', { n: 8 })).toContain('estimación')
  })
})
