import { Icon } from './Icon'
import { Tr } from '@/i18n/Tr'

/** "Revise con un técnico local" + el motivo concreto. */
export function TechReviewCallout({ textoClave }: { textoClave: string }) {
  return (
    <div className="rounded-r-2 border-2 border-medio-fg bg-medio-bg p-3 text-medio-fg">
      <h4 className="mb-0.5 flex items-center gap-1.5 text-fs-0 font-extrabold">
        <Icon name="warn" size="sm" />
        <Tr k="aviso.tecnico" />
      </h4>
      <p className="m-0"><Tr k={textoClave} /></p>
    </div>
  )
}
