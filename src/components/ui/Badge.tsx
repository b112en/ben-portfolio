import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib'

type BadgeVariant = 'default' | 'accent' | 'outline'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
  variant?: BadgeVariant
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-background-muted text-foreground-secondary border-border-subtle',
  accent: 'bg-accent-muted text-accent border-transparent',
  outline: 'bg-transparent text-muted border-border',
}

export function Badge({
  children,
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5',
        'text-label',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
