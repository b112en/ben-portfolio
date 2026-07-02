import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib'

interface AIFloatingButtonProps {
  onClick: () => void
  isOpen: boolean
}

export function AIFloatingButton({ onClick, isOpen }: AIFloatingButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn(
        'ai-floating-button glass group fixed bottom-6 right-6 z-50',
        'flex items-center gap-2.5 rounded-full px-5 py-3.5',
        'shadow-lg transition-shadow hover:shadow-xl',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        isOpen && 'pointer-events-none opacity-0',
      )}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 0.8 : 1, y: isOpen ? 20 : 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      aria-label="Ask Ben AI"
      aria-expanded={isOpen}
    >
      <span className="ai-floating-button-pulse" aria-hidden="true" />
      <span className="ai-floating-button-pulse ai-floating-button-pulse--delayed" aria-hidden="true" />

      <span className="relative flex size-8 items-center justify-center rounded-full bg-accent-muted">
        <Sparkles className="size-4 text-accent" />
      </span>
      <span className="font-display text-sm font-semibold tracking-tight text-foreground">
        Ask Ben AI
      </span>
    </motion.button>
  )
}
