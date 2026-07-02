import { motion } from 'framer-motion'
import {
  Badge,
  GlassCard,
  SectionContainer,
  SectionTitle,
} from '@/components/ui'
import { scaleIn, staggerContainer } from '@/lib'

const PLACEHOLDER_COUNT = 3

export function ProjectsPlaceholder() {
  return (
    <SectionContainer id="projects">
      <SectionTitle
        label="Selected Work"
        title="Projects"
        subtitle="A curated collection of work will appear here."
        className="mb-12"
      />

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
          <motion.div key={index} variants={scaleIn}>
            <GlassCard hover padding="lg" className="h-full">
              <div className="space-y-4">
                <div className="placeholder-block aspect-[16/10] w-full rounded-xl" />
                <div className="flex items-center justify-between">
                  <div className="placeholder-block h-4 w-28" />
                  <Badge>Coming soon</Badge>
                </div>
                <div className="placeholder-block h-3 w-full" />
                <div className="placeholder-block h-3 w-3/4" />
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  )
}
