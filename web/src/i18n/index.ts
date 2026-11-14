import es from './es.json'
import en from './en.json'
import qu from './qu.json'

export type Lang = 'es' | 'en' | 'qu'
export type Params = Record<string, string | number>
export interface Resolved {
  text: string
  /** true si la cadena pidió quechua y cayó a español (marcar "por validar"). */
  fallback: boolean
}

export const LANGS: readonly Lang[] = ['es', 'en', 'qu']
const DICTS: Record<Lang, Record<string, string>> = { es, en, qu }

/** Resuelve `key` en `lang`. Clave ausente en `qu` (o `en`) cae a `es`; ausente en `es`, devuelve la clave. */
export function translate(lang: Lang, key: string, params?: Params): Resolved {
  let fallback = false
  const resolve = (k: string, depth: number): string => {
    let raw = DICTS[lang][k]
    if (raw === undefined && lang !== 'es') {
      raw = DICTS.es[k]
      if (raw !== undefined && depth === 0) fallback = true
    }
    if (raw === undefined) return k
    if (depth > 3) return raw
    // {n} -> parámetro; {cultivo.maiz} -> otra clave del diccionario
    return raw.replace(/\{([\w.]+)\}/g, (m, name: string) => {
      if (params && name in params) return String(params[name])
      return name in DICTS.es ? resolve(name, depth + 1) : m
    })
  }
  return { text: resolve(key, 0), fallback }
}

export function t(lang: Lang, key: string, params?: Params): string {
  return translate(lang, key, params).text
}

/** true si `lang` tiene traducción propia de `key` (sin caer a español). */
export const hasOwn = (lang: Lang, key: string): boolean => key in DICTS[lang]

export const isLang = (v: unknown): v is Lang => v === 'es' || v === 'en' || v === 'qu'

/** Idioma inicial: `?lang=` válido de la URL > idioma guardado > español. */
export function idiomaInicial(search: string, guardado: string | null): Lang {
  const url = new URLSearchParams(search).get('lang')
  return isLang(url) ? url : isLang(guardado) ? guardado : 'es'
}
