import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { UseAskBenAIReturn } from '@/features/ai/types'
import { AIChatHeader } from './AIChatHeader'
import { AIMessageList } from './AIMessageList'
import { AISuggestedQuestions } from './AISuggestedQuestions'
import { AIChatInput } from './AIChatInput'

interface AIChatPanelProps {
  chat: UseAskBenAIReturn
}

const panelVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

export function AIChatPanel({ chat }: AIChatPanelProps) {
  const { isOpen, close, messages, isTyping, sendMessage, clearHistory } = chat

  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="ai-chat-backdrop fixed inset-0 z-[60] bg-foreground/20 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={close}
            aria-hidden="true"
          />

          <motion.aside
            className="ai-chat-panel glass fixed inset-y-0 right-0 z-[70] flex w-full flex-col sm:max-w-md"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-label="Ask Ben AI chat"
            aria-modal="true"
          >
            <AIChatHeader onClose={close} onClear={clearHistory} />
            <AIMessageList messages={messages} isTyping={isTyping} />
            <AISuggestedQuestions
              onSelect={sendMessage}
              disabled={isTyping}
            />
            <AIChatInput onSend={sendMessage} disabled={isTyping} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
