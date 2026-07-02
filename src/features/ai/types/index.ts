export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: Date
}

export interface AIProvider {
  generateResponse(
    message: string,
    history?: ChatMessage[],
  ): Promise<string>
}

export interface AskBenAIState {
  isOpen: boolean
  messages: ChatMessage[]
  isTyping: boolean
}

export interface UseAskBenAIReturn extends AskBenAIState {
  open: () => void
  close: () => void
  toggle: () => void
  sendMessage: (content: string) => Promise<void>
  clearHistory: () => void
}
