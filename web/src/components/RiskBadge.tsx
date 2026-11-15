import type { NivelRiesgo } from '@/types'
import { Icon, type IconName } from './Icon'
import { Tr } from '@/i18n/Tr'

const ICON: Record<NivelRiesgo, IconName> = { bajo: 'check', medio: 'warn', alto: 'stop', sin_dato: 'help' }
const CLS: Record<NivelRiesgo, string> = { bajo: 'lv-bajo', medio: 'lv-medio', alto: 'lv-alto', sin_dato: 'lv-sin' }
const LABEL: Record<NivelRiesgo, string> = { bajo: 'lvl.bajo', medio: 'lvl.medio', alto: 'lvl.alto', sin_dato: 'lvl.sin' }

/** Riesgo = icono + palabra + patrón. Nunca solo color. Con `indicador`: versión chica con el icono del indicador y su nombre solo para lectores. */
export function RiskBadge({ nivel, indicador }: { nivel: NivelRiesgo; indicador?: { icono: IconName; clave: string } }) {
  return (
    <span className={`lv ${CLS[nivel]} ${indicador ? 'lv-sm' : ''}`}>
      <Icon name={indicador ? indicador.icono : ICON[nivel]} size="sm" />
      {indicador && <span className="sr-only"><Tr k={indicador.clave} />: </span>}
      <Tr k={LABEL[nivel]} />
    </span>
  )
}

export const riskPatternClass = (n: NivelRiesgo) => CLS[n]
