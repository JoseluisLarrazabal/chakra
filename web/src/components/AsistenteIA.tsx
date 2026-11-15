import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useRoute } from '@/router'
import { useI18n } from '@/i18n/context'
import { useZona } from '@/data/zona'
import { cargarChakras, cargarConfianza, cargarEstrategias } from '@/data'
import { construirContexto, esEntradaAsistente, preguntar, recortarHistorial, type Mensaje } from '@/lib/asistente'
import { Tr } from '@/i18n/Tr'
import { Icon } from './Icon'
import { Mascota } from './Mascota'
import { Button } from '@/components/ui/button'

type Item = Mensaje | { role: 'error'; content: string }

export function AsistenteIA() {
  const route = useRoute()
  const { lang, t } = useI18n()
  const { zonaId } = useZona()
  const [abierto, setAbierto] = useState(false)
  const [items, setItems] = useState<Item[]>([])
  const [texto, setTexto] = useState('')
  const [espera, setEspera] = useState(false)
  const fab = useRef<HTMLButtonElement>(null)
  const campo = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => { if (abierto) panel.current?.focus() }, [abierto])
  // El botón «atrás» de Android cierra el panel en vez de la app.
  useEffect(() => {
    if (!abierto) return
    const alVolver = () => { setAbierto(false); fab.current?.focus() }
    window.addEventListener('popstate', alVolver)
    return () => window.removeEventListener('popstate', alVolver)
  }, [abierto])
  if (route === '/styleguide' || route === '/municipio') return null

  const cerrar = () => {
    // Cierra primero: history.back() es asíncrono y un 2.º toque rápido pediría otro back (cambia de pantalla)
    setAbierto(false); fab.current?.focus()
    if (esEntradaAsistente(history.state)) history.back()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.stopPropagation(); cerrar(); return }
    if (e.key !== 'Tab' || !panel.current) return
    const f = panel.current.querySelectorAll<HTMLElement>('button:not(:disabled), input')
    const primero = f[0], ultimo = f[f.length - 1]
    const activo = document.activeElement
    if (e.shiftKey && (activo === primero || activo === panel.current)) { e.preventDefault(); ultimo.focus() }
    else if (!e.shiftKey && (activo === ultimo || activo === panel.current)) { e.preventDefault(); primero.focus() }
  }

  async function enviar(pregunta: string, desdeCampo = false) {
    const q = pregunta.trim()
    if (!q || espera) return
    const historial: Mensaje[] = [...items.filter((i): i is Mensaje => i.role !== 'error'), { role: 'user', content: q }]
    setItems([...items, { role: 'user', content: q }])
    setTexto('')
    setEspera(true)
    const contexto = construirContexto(cargarEstrategias(zonaId), cargarChakras(zonaId), cargarConfianza(zonaId), t)
    // El servidor exige que el último mensaje sea del usuario y pide a lo sumo 8; se recorta por el principio.
    const r = await preguntar(lang, contexto, recortarHistorial(historial))
    setItems((prev) => [...prev, 'texto' in r ? { role: 'assistant', content: r.texto } : { role: 'error', content: t(`ia.err.${r.error}`) }])
    setEspera(false)
    // El botón sugerido ya no está en el DOM: el foco va al panel para que Escape siga cerrándolo y el teclado no salte.
    if (desdeCampo) campo.current?.focus()
    else panel.current?.focus()
  }

  return (
    <>
      <button ref={fab} type="button" aria-label={t('ia.fab')} aria-expanded={abierto} aria-controls={id} onClick={() => { if (abierto) return; history.pushState({ asistente: true }, ''); setAbierto(true) }}
        className="press fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-3 z-30 flex h-12 w-12 min-h-tap min-w-tap cursor-pointer items-center justify-center rounded-full border-2 border-brand bg-surface">
        <Mascota size={32} />
      </button>
      {abierto && (
        <div id={id} ref={panel} role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby={`${id}-t`} onKeyDown={onKey}
          className="fade-in outline-none fixed inset-x-0 bottom-0 z-40 flex max-h-[75dvh] flex-col gap-3 rounded-t-r-3 border-2 border-b-0 border-hair bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-3 sm:right-3 sm:w-[26rem] sm:rounded-b-r-3 sm:border-b-2">
          <div className="flex items-center gap-2">
            <span className="flex shrink-0"><Mascota size={40} pensando={espera} /></span>
            <div className="flex min-w-0 flex-1 flex-col">
              <h2 id={`${id}-t`} className="m-0 text-fs-2 font-extrabold leading-tight"><span>{t('ia.titulo')}</span></h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="whitespace-nowrap text-base text-ink-2">{t('ia.rol')}</span>
                <span className="rounded-r-1 border-2 border-medio-edge bg-medio-bg px-2 text-medio-fg font-bold">{t('ia.exp')}</span>
              </div>
            </div>
            <button type="button" aria-label={t('ia.cerrar')} onClick={cerrar} className="press flex self-start min-h-tap min-w-tap cursor-pointer items-center justify-center rounded-r-2 border-2 border-line bg-surface font-bold text-ink">
              <span aria-hidden="true" className="text-fs-2 leading-none">×</span>
            </button>
          </div>
          {lang === 'qu' && <p role="note" className="m-0 rounded-r-1 border-2 border-medio-fg bg-medio-bg px-3 py-2 font-medium text-medio-fg"><Tr k="qu.note" /></p>}
          <p className="m-0 flex items-start gap-2 rounded-r-1 border-2 border-line bg-ground p-2 text-ink-2"><Icon name="shield" size="sm" className="mt-1" /><span>{t('ia.aviso')}</span></p>
          <div aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
            {items.length === 0 && [1, 2, 3].map((n) => (
              <Button key={n} type="button" variant="outline" className="press h-auto justify-start py-2 text-left" onClick={() => void enviar(t(`ia.sug.${n}`))}>{t(`ia.sug.${n}`)}</Button>
            ))}
            {items.map((m, i) => m.role === 'error' ? (
              <p key={i} role="alert" className="m-0 flex items-start gap-2 rounded-r-2 border-2 border-alto-bg p-2 font-medium"><Icon name="stop" className="mt-0.5 text-alto-bg" /><span>{m.content}</span></p>
            ) : (
              <div key={i} className={`flex max-w-[90%] flex-col gap-0.5 rounded-r-2 border-2 p-2 ${m.role === 'user' ? 'self-end border-brand bg-brand-tint' : 'self-start border-hair bg-ground'}`}>
                <b className="text-ink-2">{t(m.role === 'user' ? 'ia.usted' : 'ia.asistente')}</b>
                <span className="whitespace-pre-wrap">{m.content}</span>
              </div>
            ))}
            {espera && <p role="status" className="m-0 flex items-center gap-2 font-bold"><span aria-hidden="true" className="spin inline-block h-5 w-5 rounded-full border-[3px] border-hair border-t-brand" />{t('ia.pensando')}</p>}
          </div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); void enviar(texto, true) }}>
            <input ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={600} enterKeyHint="send" aria-label={t('ia.campo')}
              className="min-h-tap min-w-0 flex-1 rounded-r-2 border-2 border-line bg-surface px-3 text-fs-0 text-ink" />
            <Button type="submit" disabled={espera || !texto.trim()}>{t('ia.enviar')}</Button>
          </form>
        </div>
      )}
    </>
  )
}
