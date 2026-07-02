import { motion } from 'framer-motion'
import { techStripItems } from '@/data'
import { fadeIn } from '@/lib'

export function TechStrip() {
  const items = [...techStripItems, ...techStripItems]

  return (
    <motion.div
      className="hero-tech-strip relative border-y border-border-subtle"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeIn}
    >
      <div className="hero-tech-strip-fade hero-tech-strip-fade--left" aria-hidden="true" />
      <div className="hero-tech-strip-fade hero-tech-strip-fade--right" aria-hidden="true" />

      <div className="overflow-hidden py-5">
        <motion.div
          className="flex w-max items-center gap-10"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {items.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="flex shrink-0 items-center gap-10 text-sm font-medium tracking-tight text-muted-foreground transition-colors hover:text-foreground"
            >
              {tech}
              <span className="size-1 rounded-full bg-border" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
