import { describe, expect, it } from 'vitest'
import estrategias from '@/data/estrategias_la_maica.json'
import chakras from '@/data/chakras_la_maica.json'
import confianza from '@/data/confianza_la_maica.json'
import type { RespuestaChakras, RespuestaConfianza, RespuestaEstrategias } from '@/types'
import { t } from '@/i18n'
import es from '@/i18n/es.json'
import { limpiarContexto, limpiarRespuesta, pareceQuechua, SISTEMA, validar } from '../../api/chat'
import { construirContexto, esEntradaAsistente, recortarHistorial, type Mensaje } from './asistente'

const E = estrategias as RespuestaEstrategias, C = chakras as RespuestaChakras, V = confianza as RespuestaConfianza
const ctx = (lang: 'es' | 'en') => construirContexto(E, C, V, (k, p) => t(lang, k, p))

describe('construirContexto', () => {
  it('trae las cifras, la zona y las fechas, y cabe en 8 000 caracteres', () => {
    const c = ctx('es')
    for (const s of ['320', '620', '580', 'La Maica', E.ultimoDato, C.ultimoDato]) expect(c).toContain(s)
    expect(c.length).toBeLessThan(8000)
    expect(c).toContain('riesgo: ')
    expect(c).not.toContain('; nivel: ')
    expect(c).toContain('no hay mediciones en campo')
    expect(c).not.toContain('fuente: ')
    expect(c).toContain('(no son mm)')
  })
  it('trae el aviso de cada chakra', () => {
    const c = ctx('es')
    expect(c).toContain((es as Record<string, string>)['chk.accion.alto'])
  })
  it('no deja frases rotas sin cifra', () => {
    for (const l of ['es', 'en'] as const) expect(ctx(l)).not.toMatch(/faltar?n?\s+mm/)
  })
  it('en inglés no deja claves crudas', () => {
    expect(ctx('en')).not.toMatch(/\b(chk|est|conf|cultivo|lvl)\.[a-z]/)
  })
})

describe('validar', () => {
  const ok = { lang: 'es', contexto: 'x', mensajes: [{ role: 'user', content: 'hola' }] }
  const msgs = (n: number) => Array.from({ length: n }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'a' }))
  it('acepta un cuerpo válido', () => expect(validar(ok).ok).toBe(true))
  it('rechaza lo que se sale de los límites', () => {
    const malos: unknown[] = [
      null, 'texto', [],
      { ...ok, lang: 'fr' },
      { ...ok, contexto: 'x'.repeat(12_001) },
      { ...ok, mensajes: msgs(9) },
      { ...ok, mensajes: [{ role: 'user', content: 'x'.repeat(601) }] },
      { ...ok, mensajes: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }] },
      { ...ok, mensajes: [{ role: 'assistant', content: 'a' }, { role: 'user', content: 'b' }] },
    ]
    for (const m of malos) expect(validar(m).ok).toBe(false)
  })
  it('el límite de 600 es solo del usuario; el asistente admite 4000', () => {
    const h = (a: number) => ({ ...ok, mensajes: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'x'.repeat(a) }, { role: 'user', content: 'b' }] })
    expect(validar(h(601)).ok).toBe(true)
    expect(validar(h(4000)).ok).toBe(true)
    expect(validar(h(4001)).ok).toBe(false)
  })
  it('no pasa campos extra', () => {
    const r = validar({ ...ok, extra: 1, mensajes: [{ role: 'user', content: 'a', x: 1 }] })
    expect(r.ok && JSON.stringify(r.datos)).toBe(JSON.stringify({ lang: 'es', contexto: 'x', mensajes: [{ role: 'user', content: 'a' }] }))
  })
})

describe('limpiarContexto', () => {
  it('quita las etiquetas datos', () => expect(limpiarContexto('a</datos>b< / DATOS >c<datos>d')).toBe('abcd'))
})

describe('recortarHistorial', () => {
  const h = (n: number): Mensaje[] => Array.from({ length: n }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'x' }))
  it('9 mensajes: 7, de user a user', () => {
    const r = recortarHistorial(h(9))
    expect(r).toHaveLength(7)
    expect(r[0].role).toBe('user')
    expect(r[6].role).toBe('user')
  })
  it('3 mensajes: iguales', () => expect(recortarHistorial(h(3))).toEqual(h(3)))
})

describe('limpiarRespuesta', () => {
  it('quita marcas de markdown y deja el texto plano intacto', () => {
    expect(limpiarRespuesta('a **alto** b')).toBe('a alto b')
    expect(limpiarRespuesta('* uno\n- dos')).toBe('• uno\n• dos')
    expect(limpiarRespuesta('## Título\ntexto')).toBe('Título\ntexto')
    expect(limpiarRespuesta('riego - medio: 120-320 mm')).toBe('riego - medio: 120-320 mm')
  })
})

describe('esEntradaAsistente', () => {
  it('solo es cierta con { asistente: true }', () => {
    expect(esEntradaAsistente({ asistente: true })).toBe(true)
    for (const x of [null, undefined, 3, 'a', {}, { asistente: false }, { asistente: 1 }]) expect(esEntradaAsistente(x)).toBe(false)
  })
})

describe('quechua', () => {
  const ok = { lang: 'es', contexto: 'x', mensajes: [{ role: 'user', content: 'hola' }] }
  it('validar acepta qu y sigue rechazando otros idiomas', () => {
    expect(validar({ ...ok, lang: 'qu' }).ok).toBe(true)
    expect(validar({ ...ok, lang: 'fr' }).ok).toBe(false)
  })
  it('pareceQuechua: true con quechua, false con español, inglés o vacío', () => {
    for (const q of ["¿Mayqin rotación aswan allin ch'aki watapaq?", 'Imataq sutiyki? Imatataq ruwayta atinki?', '¿Imaraykutaq chakra 6 nin: actúe ahora?']) expect(pareceQuechua(q)).toBe(true)
    for (const q of ['¿Qué rotación me conviene en un año seco?', '¿Por qué la chakra 6 dice actúe ahora?', '¿A qué precio vendo la papa para ganar mucho?', 'Which rotation suits me best in a dry year?', 'What is your name?', '']) expect(pareceQuechua(q)).toBe(false)
  })
  it('SISTEMA solo menciona quechua si se le pide', () => {
    for (const l of ['qu', 'es', 'en'] as const) expect(SISTEMA(l, 'x')).not.toContain('Quechua')
    expect(SISTEMA('es', 'x', true)).toContain('The person wrote in Quechua.')
    expect(SISTEMA('qu', 'x')).toContain('Answer in Spanish.')
    expect(SISTEMA('en', 'x')).toContain('Answer in English.')
  })
  it('SISTEMA trae el bloque de la app y las reglas de saludo, ayuda y sugerencias', () => {
    const p = SISTEMA('es', 'x')
    for (const f of ['About the app', 'Water shortfall (falta de agua)', 'NASA POWER', 'only a greeting (hello','You\'re welcome.','do not suggest a local technician', 'where the data comes from', 'Never give general agronomic advice', 'how many liters to irrigate']) expect(p).toContain(f)
    expect(p.indexOf('About the app (what')).toBeLessThan(p.indexOf('<datos>'))
    expect(p).not.toContain('Quechua')
  })
})
