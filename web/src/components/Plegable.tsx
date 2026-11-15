import { useId, useState, type ReactNode } from 'react'
import '@/styles/pantallas.css'
import { Icon } from './Icon'

/** Contenedor que anima su alto (0fr → 1fr). Cerrado no recibe foco ni se lee. */
export function Colapso({ abierto, id, children }: { abierto: boolean; id?: string; children: ReactNode }) {
  return (
    <div id={id} className="plg-cuerpo" data-abierto={abierto}>
      <div className="plg-inner">{children}</div>
    </div>
  )
}

/** Cabecera h2 con botón (`aria-expanded`) + cuerpo plegado. `cabecera` recibe si está abierto. */
export function Plegable({ cabecera, children, abierto: inicial = false, className = '', botonClass = '' }: {
  cabecera: (abierto: boolean) => ReactNode
  children: ReactNode
  abierto?: boolean
  className?: string
  botonClass?: string
}) {
  const id = useId()
  const [abierto, setAbierto] = useState(inicial)
  return (
    <div className={className}>
      <h2 className="m-0 text-base font-normal">
        <button type="button" aria-expanded={abierto} aria-controls={id} onClick={() => setAbierto(!abierto)}
          className={`plg-btn press flex min-h-tap w-full cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left text-ink ${botonClass}`}>
          <span className="min-w-0 flex-1">{cabecera(abierto)}</span>
          <Icon name="chev" size="md" className={`chev flex-none text-ink-2 ${abierto ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      <Colapso abierto={abierto} id={id}>{children}</Colapso>
    </div>
  )
}
