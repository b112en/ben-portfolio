import { motion } from 'framer-motion'
import { GlassCard, SectionContainer, SectionTitle } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

export function AboutPlaceholder() {
  return (
    <SectionContainer id="about" className="bg-background-subtle/50">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionTitle
          label="About"
          title="The story behind the work"
          subtitle="A personal introduction and background will be shared here."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="space-y-6"
        >
          <motion.div variants={fadeUp}>
            <GlassCard padding="lg">
              <div className="space-y-4">
                <div className="placeholder-block h-4 w-24" />
                <div className="placeholder-block h-3 w-full" />
                <div className="placeholder-block h-3 w-full" />
                <div className="placeholder-block h-3 w-4/5" />
              </div>
            </GlassCard>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4">
            {['Focus', 'Approach', 'Values'].map((item) => (
              <GlassCard key={item} padding="sm" className="text-center">
                <p className="text-label mb-2">{item}</p>
                <div className="placeholder-block mx-auto h-3 w-12" />
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </SectionContainer>
  )
}
