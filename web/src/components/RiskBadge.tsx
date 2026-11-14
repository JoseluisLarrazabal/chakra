import type { NivelRiesgo } from '@/types'
import { Icon, type IconName } from './Icon'
import { Tr } from '@/i18n/Tr'

const ICON: Record<NivelRiesgo, IconName> = { bajo: 'check', medio: 'warn', alto: 'stop', sin_dato: 'help' }
const CLS: Record<NivelRiesgo, string> = { bajo: 'lv-bajo', medio: 'lv-medio', alto: 'lv-alto', sin_dato: 'lv-sin' }
const LABEL: Record<NivelRiesgo, string> = { bajo: 'lvl.bajo', medio: 'lvl.medio', alto: 'lvl.alto', sin_dato: 'lvl.sin' }

/** Riesgo = icono + palabra + patrón. Nunca solo color. */
export function RiskBadge({ nivel }: { nivel: NivelRiesgo }) {
  return (
    <span className={`lv ${CLS[nivel]}`}>
      <Icon name={ICON[nivel]} size="sm" />
      <Tr k={LABEL[nivel]} />
    </span>
  )
}

export const riskPatternClass = (n: NivelRiesgo) => CLS[n]
