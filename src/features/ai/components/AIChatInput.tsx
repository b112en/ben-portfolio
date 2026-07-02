import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowUp } from 'lucide-react'

interface AIChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function AIChatInput({ onSend, disabled = false }: AIChatInputProps) {
  const [input, setInput] = useState('')

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || disabled) return
    onSend(input)
    setInput('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="ai-chat-input border-t border-border-subtle p-4"
    >
      <div className="glass flex items-end gap-2 rounded-2xl p-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about Ben's work..."
          disabled={disabled}
          rows={1}
          className="ai-chat-textarea max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
          aria-label="Message input"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="ai-chat-send flex size-9 shrink-0 items-center justify-center rounded-xl bg-foreground text-background transition-all hover:opacity-90 disabled:opacity-40"
          aria-label="Send message"
        >
          <ArrowUp className="size-4" />
        </button>
      </div>
      <p className="mt-2 text-center text-[0.65rem] text-muted-foreground">
        Powered by Ben AI · Local knowledge base
      </p>
    </form>
  )
}
