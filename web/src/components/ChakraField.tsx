import type { CSSProperties } from 'react'
import type { Chakra, NivelRiesgo } from '@/types'
import { ACCION_NIVEL, ICONO_NIVEL, porFilas } from '@/lib/chakras'
import { useI18n } from '@/i18n/context'
import { Icon } from './Icon'

interface Props {
  chakras: readonly Chakra[]
  filas: number
  columnas: number
  seleccionId: string | undefined
  onSelect: (id: string) => void
  /** Si hay nivel, las chakras de otro nivel se atenúan. */
  resaltar?: NivelRiesgo | null
}

/** Campo isométrico: cada chakra es un botón real. Cinco canales: color, altura, patrón, icono y palabra (nombre accesible). */
export function ChakraField({ chakras, filas, columnas, seleccionId, onSelect, resaltar = null }: Props) {
  const { t } = useI18n()
  return (
    <div className="chk-wrap">
      <div className="chk-stage" style={{ '--cols': columnas, '--rows': filas } as CSSProperties}>
        <div className="chk-plane">
          {porFilas(chakras).map((c, i) => {
            const nombre = t('chk.btn', {
              nombre: t('chk.nombre', { n: c.numero }),
              cultivo: t(`cultivo.${c.cultivo}`).toLowerCase(),
              etapa: t(c.etapaClave),
              accion: t(ACCION_NIVEL[c.nivel]).toLowerCase(),
            })
            return (
              <div key={c.id} className="chk-cell" data-nivel={c.nivel} data-sel={c.id === seleccionId} data-dim={resaltar !== null && c.nivel !== resaltar}
                style={{ gridRow: c.fila + 1, gridColumn: c.columna + 1, '--i': i } as CSSProperties}>
                <span className="chk-face chk-f-b" aria-hidden="true" />
                <span className="chk-face chk-f-l" aria-hidden="true" />
                <button type="button" className="chk-top" aria-label={nombre} aria-pressed={c.id === seleccionId} onClick={() => onSelect(c.id)} />
                <span className="chk-sign" aria-hidden="true"><Icon name={ICONO_NIVEL[c.nivel]} />{c.numero}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
