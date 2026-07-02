import { useCallback, useEffect, useRef, useState } from 'react'
import { welcomeMessage } from '@/data/knowledge'
import { generateAIResponse } from '@/features/ai/services'
import type { ChatMessage, UseAskBenAIReturn } from '@/features/ai/types'

function createMessage(role: ChatMessage['role'], content: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: new Date(),
  }
}

export function useAskBenAI(): UseAskBenAIReturn {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const initialized = useRef(false)
  const messagesRef = useRef(messages)
  const isTypingRef = useRef(false)
  messagesRef.current = messages

  useEffect(() => {
    if (isOpen && !initialized.current) {
      initialized.current = true
      setMessages([createMessage('assistant', welcomeMessage)])
    }
  }, [isOpen])

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  const clearHistory = useCallback(() => {
    setMessages([createMessage('assistant', welcomeMessage)])
  }, [])

  const sendMessage = useCallback(async (content: string) => {
    const trimmed = content.trim()
    if (!trimmed || isTypingRef.current) return

    const userMessage = createMessage('user', trimmed)
    setMessages((prev) => [...prev, userMessage])
    isTypingRef.current = true
    setIsTyping(true)

    try {
      const history = [...messagesRef.current, userMessage]
      const response = await generateAIResponse(trimmed, history)
      setMessages((prev) => [...prev, createMessage('assistant', response)])
    } catch {
      setMessages((prev) => [
        ...prev,
        createMessage('assistant', 'Sorry, something went wrong. Please try again.'),
      ])
    } finally {
      isTypingRef.current = false
      setIsTyping(false)
    }
  }, [])

  return {
    isOpen,
    messages,
    isTyping,
    open,
    close,
    toggle,
    sendMessage,
    clearHistory,
  }
}
