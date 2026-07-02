import { RotateCcw, Sparkles, X } from 'lucide-react'

interface AIChatHeaderProps {
  onClose: () => void
  onClear: () => void
}

export function AIChatHeader({ onClose, onClear }: AIChatHeaderProps) {
  return (
    <div className="ai-chat-header flex items-center justify-between border-b border-border-subtle px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-accent-muted">
          <Sparkles className="size-5 text-accent" />
        </div>
        <div>
          <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
            Ask Ben AI
          </h2>
          <p className="text-xs text-muted">Portfolio assistant</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onClear}
          className="flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-background-muted hover:text-foreground"
          aria-label="Clear conversation"
        >
          <RotateCcw className="size-4" />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-background-muted hover:text-foreground"
          aria-label="Close chat"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  )
}
