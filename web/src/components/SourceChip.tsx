import type { FuenteNasa } from '@/types'
import { useI18n } from '@/i18n/context'

/** Fuente NASA del dato. Solo texto: nunca logo ni identificadores de misión. */
export function SourceChip({ fuente }: { fuente: FuenteNasa }) {
  const { t } = useI18n()
  return (
    <span title={t(`src.${fuente}`)} className="inline-flex min-h-7 items-center rounded-r-1 border-2 border-line bg-surface px-2 font-mono font-semibold text-ink-2">
      {t('src.label', { nombre: fuente })}
    </span>
  )
}
