import { Tr } from '@/i18n/Tr'
import { RiskBadge } from './RiskBadge'

/** "Lo que no sabemos". Con `sinDatoClave`, añade el estado "sin dato". */
export function GapNotice({ textoClave, sinDatoClave }: { textoClave: string; sinDatoClave?: string }) {
  return (
    <div>
      <h4 className="mb-0.5 text-fs-0 font-extrabold"><Tr k="d.unk" /></h4>
      <p className="m-0"><Tr k={textoClave} /></p>
      {sinDatoClave && (
        <p className="m-0 mt-2 flex flex-wrap items-center gap-2">
          <RiskBadge nivel="sin_dato" />
          <span><Tr k={sinDatoClave} /></span>
        </p>
      )}
    </div>
  )
}
