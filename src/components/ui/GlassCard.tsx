import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

const paddingStyles = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function GlassCard({
  children,
  className,
  hover = false,
  padding = 'md',
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass rounded-2xl',
        paddingStyles[padding],
        hover &&
          'transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-0.5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
