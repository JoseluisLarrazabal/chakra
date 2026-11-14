import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { zonasDisponibles } from './index'
import { zonaPorDefecto } from './cargador'

const STORAGE_KEY = 'chakra.zona'

function leer(): string {
  const zonas = zonasDisponibles()
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (zonas.some((z) => z.id === v)) return v as string
  } catch {
    /* sin almacenamiento: vale la zona por defecto */
  }
  return zonaPorDefecto(zonas)
}

interface ZonaCtx { zonaId: string; setZonaId: (id: string) => void; zonas: { id: string; nombre: string }[] }
const Ctx = createContext<ZonaCtx | null>(null)

export function ZonaProvider({ children }: { children: ReactNode }) {
  const [zonaId, setState] = useState(leer)
  const setZonaId = useCallback((id: string) => {
    setState(id)
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* la zona vale solo para esta sesión */
    }
  }, [])
  const value = useMemo(() => ({ zonaId, setZonaId, zonas: zonasDisponibles() }), [zonaId, setZonaId])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useZona(): ZonaCtx {
  const v = useContext(Ctx)
  if (!v) throw new Error('useZona fuera de ZonaProvider')
  return v
}
