import { motion } from 'framer-motion'

export function AITypingIndicator() {
  return (
    <motion.div
      className="ai-message ai-message--assistant"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="ai-typing-indicator glass">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="ai-typing-dot"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
