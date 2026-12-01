import { cn } from '@/utilities/ui'
import * as React from 'react'

export const fieldClassName =
  'w-full min-w-0 border border-black/40 bg-white px-4 text-base font-medium text-foreground placeholder:text-foreground/50 transition-colors outline-none focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive'

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  type,
  ...props
}) => (
  <input
    data-slot="input"
    className={cn(fieldClassName, 'h-12', className)}
    type={type}
    {...props}
  />
)

export { Input }
