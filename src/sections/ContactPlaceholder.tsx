import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import {
  Button,
  GlassCard,
  SectionContainer,
  SectionTitle,
} from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

export function ContactPlaceholder() {
  return (
    <SectionContainer id="contact">
      <div className="mx-auto max-w-2xl">
        <SectionTitle
          label="Contact"
          title="Let's connect"
          subtitle="A contact form and details will be added here."
          align="center"
          className="mb-12"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.div variants={fadeUp}>
            <GlassCard padding="lg">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="placeholder-block h-3 w-16" />
                  <div className="placeholder-block h-10 w-full rounded-lg" />
                </div>
                <div className="space-y-2">
                  <div className="placeholder-block h-3 w-16" />
                  <div className="placeholder-block h-10 w-full rounded-lg" />
                </div>
                <div className="space-y-2">
                  <div className="placeholder-block h-3 w-20" />
                  <div className="placeholder-block h-28 w-full rounded-lg" />
                </div>
                <Button className="w-full" size="lg" disabled>
                  <Mail className="size-4" />
                  Send Message
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </SectionContainer>
  )
}
