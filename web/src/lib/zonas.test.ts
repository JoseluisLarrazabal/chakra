import { describe, expect, it } from 'vitest'
import { direccionGesto, zonaVecina } from './zonas'

describe('direccionGesto', () => {
  it('ignora un recorrido corto', () => expect(direccionGesto(-47, 0)).toBe(0))
  it('ignora una diagonal', () => expect(direccionGesto(-60, 50)).toBe(0))
  it('ignora un gesto vertical', () => expect(direccionGesto(10, 120)).toBe(0))
  it('izquierda = siguiente', () => expect(direccionGesto(-80, 10)).toBe(1))
  it('derecha = anterior', () => expect(direccionGesto(80, -10)).toBe(-1))
})

describe('zonaVecina', () => {
  const ids = ['a', 'b', 'c']
  it('avanza y retrocede', () => {
    expect(zonaVecina(ids, 'b', 1)).toBe('c')
    expect(zonaVecina(ids, 'b', -1)).toBe('a')
  })
  it('da la vuelta en los extremos', () => {
    expect(zonaVecina(ids, 'c', 1)).toBe('a')
    expect(zonaVecina(ids, 'a', -1)).toBe('c')
  })
  it('una sola zona o id desconocido', () => {
    expect(zonaVecina(['a'], 'a', 1)).toBe('a')
    expect(zonaVecina(ids, 'x', 1)).toBe('x')
  })
})
