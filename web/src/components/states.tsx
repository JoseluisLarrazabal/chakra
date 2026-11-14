import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Icon } from './Icon'
import { Tr } from '@/i18n/Tr'

export function EmptyState({ titulo, descripcionClave = 'state.empty.desc', as: H = 'h2' }: { titulo: ReactNode; descripcionClave?: string; as?: 'h1' | 'h2' }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-r-3 border-2 border-dashed border-line bg-surface p-5">
      <Icon name="soil" size="lg" className="text-ink-2" />
      <H className="text-fs-3 font-extrabold">{titulo}</H>
      <p className="m-0 text-ink-2"><Tr k={descripcionClave} /></p>
    </div>
  )
}

export function LoadingState({ labelClave = 'state.loading' }: { labelClave?: string }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-r-3 border-2 border-hair bg-surface p-5">
      <span aria-hidden="true" className="spin inline-block h-5 w-5 rounded-full border-[3px] border-hair border-t-brand" />
      <span className="font-bold"><Tr k={labelClave} /></span>
    </div>
  )
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-2 rounded-r-3 border-[3px] border-alto-bg bg-surface p-5">
      <Icon name="stop" size="lg" className="text-alto-bg" />
      <h2 className="text-fs-3 font-extrabold"><Tr k="state.error.title" /></h2>
      <p className="m-0 text-ink-2"><Tr k="state.error.desc" /></p>
      {onRetry && <Button type="button" onClick={onRetry}><Tr k="state.error.retry" /></Button>}
    </div>
  )
}
