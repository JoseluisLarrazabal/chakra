import type { ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// shadcn Button adaptado a CHAKRA: 44 px táctil, 16 px, tokens de marca.
const buttonVariants = cva(
  'inline-flex min-h-tap cursor-pointer items-center justify-center gap-2 rounded-r-2 border-2 border-brand px-4 text-fs-0 font-bold disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        outline: 'bg-surface text-brand',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Button({ className, variant, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>) {
  return <button data-slot="button" className={cn(buttonVariants({ variant }), className)} {...props} />
}

export { Button }
