import type { ReactNode } from 'react'

function formatMessageContent(content: string): ReactNode[] {
  const parts = content.split(/(\*\*[^*]+\*\*)/g)

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part.split('\n').map((line, lineIndex, arr) => (
      <span key={`${index}-${lineIndex}`}>
        {line}
        {lineIndex < arr.length - 1 && <br />}
      </span>
    ))
  })
}

interface AIMessageProps {
  role: 'user' | 'assistant'
  content: string
}

export function AIMessage({ role, content }: AIMessageProps) {
  return (
    <div
      className={`ai-message ai-message--${role}`}
      role="article"
      aria-label={role === 'user' ? 'Your message' : 'Ben AI response'}
    >
      <div className={`ai-message-bubble ai-message-bubble--${role}`}>
        <div className="ai-message-content text-sm leading-relaxed">
          {formatMessageContent(content)}
        </div>
      </div>
    </div>
  )
}
