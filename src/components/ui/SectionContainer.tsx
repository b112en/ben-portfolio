import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib'
import { Container } from './Container'

type SectionSize = 'default' | 'narrow' | 'wide'

interface SectionContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  id?: string
  size?: SectionSize
  className?: string
}

const sizeStyles: Record<SectionSize, string> = {
  default: 'max-w-7xl',
  narrow: 'max-w-3xl',
  wide: 'max-w-[90rem]',
}

export function SectionContainer({
  children,
  id,
  size = 'default',
  className,
  ...props
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn('py-16 sm:py-24', className)}
      {...props}
    >
      <Container className={sizeStyles[size]}>{children}</Container>
    </section>
  )
}
