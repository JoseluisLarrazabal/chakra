import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isLang, t as tr, translate, type Lang, type Params, type Resolved } from './index'

const STORAGE_KEY = 'chakra.lang'

function readStored(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isLang(v) ? v : 'es'
  } catch {
    return 'es'
  }
}

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string, params?: Params) => string
  tx: (key: string, params?: Params) => Resolved
}

const Ctx = createContext<I18n | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* sin almacenamiento: el idioma vale solo para esta sesión */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, params) => tr(lang, key, params),
      tx: (key, params) => translate(lang, key, params),
    }),
    [lang, setLang],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n(): I18n {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n fuera de I18nProvider')
  return v
}
