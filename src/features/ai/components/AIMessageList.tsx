import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ChatMessage } from '@/features/ai/types'
import { fadeUp, staggerContainerFast } from '@/lib'
import { AIMessage } from './AIMessage'
import { AITypingIndicator } from './AITypingIndicator'

interface AIMessageListProps {
  messages: ChatMessage[]
  isTyping: boolean
}

export function AIMessageList({ messages, isTyping }: AIMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  return (
    <div className="ai-message-list flex-1 overflow-y-auto px-5 py-4">
      <motion.div
        className="space-y-4"
        variants={staggerContainerFast}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              layout
            >
              <AIMessage role={message.role} content={message.content} />
            </motion.div>
          ))}
        </AnimatePresence>

        <AnimatePresence>{isTyping && <AITypingIndicator />}</AnimatePresence>
      </motion.div>
      <div ref={bottomRef} />
    </div>
  )
}
