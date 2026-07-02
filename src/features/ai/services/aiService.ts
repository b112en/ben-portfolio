import type { AIProvider, ChatMessage } from '@/features/ai/types'
import {
  retrieveResponse,
  simulateTypingDelay,
} from './knowledgeRetrieval'

/**
 * Phase 1: Local knowledge-based AI simulation.
 * Replace or extend with OpenAIProvider when API integration is ready.
 */
export class LocalKnowledgeProvider implements AIProvider {
  async generateResponse(
    message: string,
    _history?: ChatMessage[],
  ): Promise<string> {
    const delay = simulateTypingDelay(message)
    await new Promise((resolve) => setTimeout(resolve, delay))
    return retrieveResponse(message)
  }
}

let provider: AIProvider = new LocalKnowledgeProvider()

export function setAIProvider(newProvider: AIProvider): void {
  provider = newProvider
}

export function getAIProvider(): AIProvider {
  return provider
}

export async function generateAIResponse(
  message: string,
  history?: ChatMessage[],
): Promise<string> {
  return provider.generateResponse(message, history)
}
