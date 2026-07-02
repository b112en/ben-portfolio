import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Badge, Button, GlassCard, SectionContainer } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

export function HeroPlaceholder() {
  return (
    <SectionContainer className="relative pt-8 sm:pt-16">
      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <Badge variant="accent" className="mb-6">
            Available for work
          </Badge>
        </motion.div>

        <motion.h1 className="text-display mb-6" variants={fadeUp}>
          Crafting digital
          <br />
          <span className="text-muted">experiences</span>
        </motion.h1>

        <motion.p className="text-body-lg mb-10 max-w-xl" variants={fadeUp}>
          A premium portfolio showcasing thoughtful design and meticulous
          engineering. Content coming soon.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          variants={fadeUp}
        >
          <Button size="lg">View Projects</Button>
          <Button variant="outline" size="lg">
            Get in Touch
          </Button>
        </motion.div>

        <motion.div className="mt-20 w-full max-w-2xl" variants={fadeUp}>
          <GlassCard padding="lg" className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, var(--color-accent-muted), transparent 70%)',
              }}
            />
            <div className="relative space-y-4">
              <div className="placeholder-block h-4 w-32" />
              <div className="placeholder-block h-3 w-full max-w-md mx-auto" />
              <div className="placeholder-block h-3 w-full max-w-sm mx-auto" />
            </div>
          </GlassCard>
        </motion.div>

        <motion.a
          href="#projects"
          className="mt-16 flex flex-col items-center gap-2 text-muted transition-colors hover:text-foreground"
          variants={fadeUp}
          aria-label="Scroll to projects"
        >
          <span className="text-label">Explore</span>
          <ArrowDown className="size-4 animate-bounce" />
        </motion.a>
      </motion.div>
    </SectionContainer>
  )
}
