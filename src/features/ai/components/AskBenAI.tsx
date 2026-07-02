import { useAskBenAI } from '@/features/ai/hooks'
import { AIFloatingButton } from './AIFloatingButton'
import { AIChatPanel } from './AIChatPanel'

export function AskBenAI() {
  const chat = useAskBenAI()

  return (
    <>
      <AIFloatingButton onClick={chat.open} isOpen={chat.isOpen} />
      <AIChatPanel chat={chat} />
    </>
  )
}
