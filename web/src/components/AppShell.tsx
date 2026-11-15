import { useEffect, useRef, type ReactNode } from 'react'
import { href, useRoute, type Route } from '@/router'
import { Icon, Logo, type IconName } from './Icon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { AsistenteIA } from './AsistenteIA'
import { Tr } from '@/i18n/Tr'
import { useI18n } from '@/i18n/context'

const TABS: { r: Route; icon: IconName; k: string }[] = [
  { r: '/', icon: 'home', k: 'nav.chacra' },
  { r: '/comparar', icon: 'compare', k: 'nav.comparar' },
  { r: '/calendario', icon: 'cal', k: 'nav.calendario' },
  { r: '/confianza', icon: 'shield', k: 'nav.confianza' },
]
const SIDE: { r: Route; icon: IconName; k: string }[] = [{ r: '/municipio', icon: 'map', k: 'nav.municipio' }, ...TABS]
const TITLE: Record<Route, string> = {
  '/': 't.chacra', '/comparar': 't.cmp', '/calendario': 't.cal', '/confianza': 't.confianza', '/municipio': 't.municipio', '/styleguide': 't.styleguide',
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <Logo size={32} />
      <b className="text-fs-2 font-extrabold leading-none tracking-[.09em] text-brand"><Tr k="brand.name" /></b>
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const route = useRoute()
  const { lang, t } = useI18n()
  const main = useRef<HTMLElement>(null)
  const desk = route === '/municipio'

  const first = useRef(true)

  useEffect(() => {
    document.title = `${t(TITLE[route])} · ${t('brand.name')}`
  }, [route, t])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [route])

  return (
    <div className={`flex min-h-dvh flex-col ${desk ? 'lg:grid lg:grid-cols-[220px_1fr]' : ''}`}>
      <a href="#contenido" onClick={(e) => { e.preventDefault(); main.current?.focus() }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-r-2 focus:bg-brand focus:px-4 focus:py-3 focus:text-white">
        <Tr k="nav.skip" />
      </a>
      {desk && (
        <aside className="hidden flex-col gap-4 border-r border-hair bg-surface p-4 lg:flex">
          <Brand />
          <nav aria-label={t('nav.label')} className="flex flex-col gap-1">
            {SIDE.map((s) => (
              <a key={s.r} href={href(s.r)} aria-current={route === s.r ? 'page' : undefined}
                className={`flex min-h-tap items-center gap-2 rounded-r-2 px-3 font-bold no-underline ${route === s.r ? 'bg-brand text-white' : 'text-ink hover:bg-ground'}`}>
                <Icon name={s.icon} /><Tr k={s.k} />
              </a>
            ))}
          </nav>
          <p className="m-0 flex items-start gap-2 text-ink-2"><Icon name="shield" size="sm" className="mt-1" /><span><Tr k="reminder" /></span></p>
        </aside>
      )}
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <header className={`flex flex-col border-b border-hair bg-surface ${desk ? 'lg:hidden' : ''}`}>
          <div className="flex h-[55px] items-center justify-between gap-2 px-3">
            <Brand />
            <div className="flex items-center gap-3">
              <a href={href('/municipio')} className="hidden min-h-tap items-center gap-2 rounded-r-2 px-3 font-bold text-ink no-underline hover:bg-ground lg:inline-flex"><Icon name="map" /><Tr k="nav.municipio" /></a>
              <LanguageSwitcher />
            </div>
          </div>
          {lang === 'qu' && <p role="note" className="m-0 mx-3 mb-3 rounded-r-1 border-2 border-medio-fg bg-medio-bg px-3 py-2 font-medium text-medio-fg"><Tr k="qu.note" /></p>}
        </header>
        {desk && (
          <div className="hidden items-center justify-end gap-3 border-b border-hair bg-surface p-3 lg:flex">
            {lang === 'qu' && <p role="note" className="m-0 mr-auto rounded-r-1 border-2 border-medio-fg bg-medio-bg px-3 py-2 font-medium text-medio-fg"><Tr k="qu.note" /></p>}
            <LanguageSwitcher />
          </div>
        )}
        <main key={route} id="contenido" ref={main} tabIndex={-1} className={`page-in mx-auto flex w-full min-w-0 flex-1 flex-col gap-4 p-3 outline-none ${desk ? 'max-w-5xl' : 'max-w-2xl'}`}>
          {route === '/' && <p className="m-0 text-ink-2"><Tr k="brand.desc" /></p>}
          {children}
          <p className={`m-0 flex items-start gap-2 text-ink-2 ${desk ? 'lg:hidden' : ''}`}><Icon name="shield" size="sm" className="mt-1" /><span><Tr k="reminder" /></span></p>
        </main>
        <nav aria-label={t('nav.label')} className={`sticky bottom-0 grid grid-cols-4 border-t border-hair bg-surface pb-[env(safe-area-inset-bottom)] ${desk ? 'lg:hidden' : ''}`}>
          {TABS.map((tab) => (
            <a key={tab.r} href={href(tab.r)} aria-current={route === tab.r ? 'page' : undefined}
              className={`flex min-h-16 min-w-0 flex-col items-center justify-center gap-0.5 px-0 py-1 text-center font-bold leading-tight no-underline ${route === tab.r ? 'bg-brand text-white' : 'text-ink-2'}`}>
              <Icon name={tab.icon} size="lg" /><span className="max-w-full tracking-tighter"><Tr k={tab.k} /></span>
            </a>
          ))}
        </nav>
      </div>
      <AsistenteIA />
    </div>
  )
}
