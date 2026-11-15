import { useId } from 'react'
import type { TipoAnio } from '@/types'
import '@/styles/pantallas.css'
import { Tr } from '@/i18n/Tr'

const OPTS: { v: TipoAnio; k: string }[] = [
  { v: 'seco', k: 'anio.seco' },
  { v: 'normal', k: 'anio.normal' },
  { v: 'lluvioso', k: 'anio.lluvioso' },
]

export function YearTypeToggle({ value, onChange }: { value: TipoAnio; onChange: (v: TipoAnio) => void }) {
  const name = useId()
  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
      <legend className="mb-2 p-0 font-bold"><Tr k="year.label" /></legend>
      <div className="grid grid-cols-3 gap-2">
        {OPTS.map((o) => (
          <label key={o.v} className="seg-opt pulsa">
            <input type="radio" name={name} value={o.v} checked={value === o.v} onChange={() => onChange(o.v)} className="absolute inset-0 cursor-pointer opacity-0" />
            <span><Tr k={o.k} /></span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
