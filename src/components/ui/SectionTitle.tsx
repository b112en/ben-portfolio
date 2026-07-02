import type { HTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn, fadeUp } from '@/lib'

interface SectionTitleProps extends HTMLAttributes<HTMLDivElement> {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  animated?: boolean
}

export function SectionTitle({
  label,
  title,
  subtitle,
  align = 'left',
  animated = true,
  className,
  ...props
}: SectionTitleProps) {
  const content = (
    <div
      className={cn(
        'space-y-3',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        className,
      )}
      {...props}
    >
      {label && <p className="text-label">{label}</p>}
      <h2 className="text-section-title">{title}</h2>
      {subtitle && <p className="text-subtitle">{subtitle}</p>}
    </div>
  )

  if (!animated) return content

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeUp}
    >
      {content}
    </motion.div>
  )
}
