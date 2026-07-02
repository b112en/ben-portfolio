import { motion } from 'framer-motion'
import { Download, Mail, ArrowRight } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { heroContent } from '@/data'
import { fadeUp, heroStagger, textReveal } from '@/lib'

export function HeroContent() {
  const { badge, headline, subheadline, description, ctas } = heroContent

  return (
    <motion.div
      className="flex flex-col justify-center"
      variants={heroStagger}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={fadeUp}>
        <Badge variant="accent" className="mb-8 gap-2 px-3 py-1">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-40" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          {badge}
        </Badge>
      </motion.div>

      <h1 className="mb-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
        {headline.map((line) => (
          <motion.span
            key={line}
            className="block overflow-hidden"
            variants={textReveal}
          >
            {line}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="mb-4 max-w-xl text-[clamp(1rem,2vw,1.125rem)] leading-relaxed text-foreground-secondary"
        variants={fadeUp}
      >
        {subheadline}
      </motion.p>

      <motion.p
        className="mb-10 max-w-lg text-body leading-relaxed"
        variants={fadeUp}
      >
        {description}
      </motion.p>

      <motion.div
        className="flex flex-wrap items-center gap-3 sm:gap-3"
        variants={fadeUp}
      >
        <Button href={ctas.projects.href} size="lg" className="w-full sm:w-auto">
          {ctas.projects.label}
          <ArrowRight className="size-4" />
        </Button>
        <Button
          href={ctas.cv.href}
          variant="outline"
          size="lg"
          download
          className="w-full sm:w-auto"
        >
          <Download className="size-4" />
          {ctas.cv.label}
        </Button>
        <Button
          href={ctas.contact.href}
          variant="ghost"
          size="lg"
          className="w-full sm:w-auto"
        >
          <Mail className="size-4" />
          {ctas.contact.label}
        </Button>
      </motion.div>
    </motion.div>
  )
}
