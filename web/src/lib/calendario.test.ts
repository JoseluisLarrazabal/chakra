import { describe, expect, it } from 'vitest'
import { filaDeMes, rangosDeMeses, segmentosAnio, tramosSembrados } from './calendario'

const resumen = (s: ReturnType<typeof segmentosAnio>) => s.map((x) => `${x.cultivo}:${x.fila}+${x.largo}`)

describe('segmentosAnio', () => {
  it('tramo sin cruce (agosto a octubre)', () => {
    expect(resumen(segmentosAnio([{ cultivo: 'papa', mesDesde: 8, mesHasta: 10 }]))).toEqual([
      'sin_cultivo:0+1', 'papa:1+3', 'sin_cultivo:4+8',
    ])
  })
  it('tramo que cruza junio a julio se parte en dos', () => {
    const s = segmentosAnio([{ cultivo: 'haba', mesDesde: 5, mesHasta: 9 }])
    expect(resumen(s)).toEqual(['haba:0+3', 'sin_cultivo:3+7', 'haba:10+2'])
    expect([s[0].mesDesde, s[0].mesHasta, s[2].mesDesde, s[2].mesHasta]).toEqual([7, 9, 5, 6])
  })
  it('tramo que cruza diciembre a enero queda en un solo segmento', () => {
    const s = segmentosAnio([{ cultivo: 'maiz', mesDesde: 11, mesHasta: 4 }])
    expect(resumen(s)).toEqual(['sin_cultivo:0+4', 'maiz:4+6', 'sin_cultivo:10+2'])
    expect([s[1].mesDesde, s[1].mesHasta]).toEqual([11, 4])
  })
  it('meses sin tramo quedan como sin_cultivo y siempre suman 12', () => {
    expect(resumen(segmentosAnio([]))).toEqual(['sin_cultivo:0+12'])
    const s = segmentosAnio([{ cultivo: 'papa', mesDesde: 10, mesHasta: 2 }, { cultivo: 'arveja', mesDesde: 3, mesHasta: 6 }])
    expect(s.reduce((n, x) => n + x.largo, 0)).toBe(12)
    expect(s.find((x) => x.cultivo === 'sin_cultivo')?.largo).toBe(3)
  })
})

describe('rangosDeMeses', () => {
  it('une meses contiguos del año agrícola, también a través del corte', () => {
    expect(filaDeMes(7)).toBe(0)
    expect(rangosDeMeses([6, 7, 8, 12])).toEqual([{ fila: 0, largo: 2 }, { fila: 5, largo: 1 }, { fila: 11, largo: 1 }])
  })
})

describe('fixture', () => {
  it('la helada solo se marca en meses con cultivo sembrado', async () => {
    const { default: data } = await import('@/fixtures/estrategias.json')
    for (const e of data.estrategias) {
      const sembrados = segmentosAnio(e.cultivos as never).filter((s) => s.cultivo !== 'sin_cultivo').flatMap((s) => Array.from({ length: s.largo }, (_, i) => ((s.fila + i + 6) % 12) + 1))
      for (const m of e.riesgosMes.helada) expect(sembrados).toContain(m)
    }
  })
})

describe('casos límite', () => {
  it('ignora meses que no sean enteros de 1 a 12', () => {
    expect(rangosDeMeses([0, 13, 1.5, -1, 7])).toEqual([{ fila: 0, largo: 1 }])
    expect(resumen(segmentosAnio([{ cultivo: 'papa', mesDesde: 0, mesHasta: 13 }]))).toEqual(['sin_cultivo:0+12'])
  })
  it('si dos tramos se solapan, gana el último', () => {
    const s = segmentosAnio([{ cultivo: 'papa', mesDesde: 7, mesHasta: 10 }, { cultivo: 'haba', mesDesde: 9, mesHasta: 11 }])
    expect(resumen(s)).toEqual(['papa:0+2', 'haba:2+3', 'sin_cultivo:5+7'])
  })
})

describe('tramosSembrados (lista para lector de pantalla)', () => {
  it('con los datos reales de la rotación B el haba sale una sola vez, de junio a agosto', async () => {
    const { default: data } = await import('@/data/estrategias_distrito_9.json')
    const lista = (l: string) => tramosSembrados(data.estrategias.find((e) => e.letra === l)!.cultivos as never).map((t) => `${t.cultivo}:${t.mesDesde}-${t.mesHasta}`)
    expect(lista('B')).toEqual(['maiz:11-4', 'haba:6-8'])
    expect(lista('A')).toEqual(['maiz:11-4'])
    expect(lista('C')).toEqual(['papa:11-3', 'arveja:7-9'])
  })
})
