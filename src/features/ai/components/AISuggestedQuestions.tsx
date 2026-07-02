import { motion } from 'framer-motion'
import { suggestedQuestions } from '@/data/knowledge'
import { fadeUp } from '@/lib'

interface AISuggestedQuestionsProps {
  onSelect: (question: string) => void
  disabled?: boolean
}

export function AISuggestedQuestions({
  onSelect,
  disabled = false,
}: AISuggestedQuestionsProps) {
  return (
    <div className="ai-suggestions border-t border-border-subtle px-5 py-4">
      <p className="text-label mb-3">Suggested questions</p>
      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((question, index) => (
          <motion.button
            key={question}
            type="button"
            onClick={() => onSelect(question)}
            disabled={disabled}
            className="ai-suggestion-chip"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            {question}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
