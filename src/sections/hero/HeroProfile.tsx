import { motion } from 'framer-motion'
import { floatingTechBadges } from '@/data'
import {
  createFloatTransition,
  cn,
  fadeIn,
  floatingBadge,
  scaleIn,
  staggerContainer,
} from '@/lib'

export function HeroProfile() {
  return (
    <motion.div
      className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none lg:justify-end"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Ambient blur orbs */}
      <div className="hero-blur-orb hero-blur-orb--primary" aria-hidden="true" />
      <div className="hero-blur-orb hero-blur-orb--secondary" aria-hidden="true" />

      <motion.div
        className="hero-profile-card relative w-full max-w-sm"
        variants={scaleIn}
      >
        {/* Liquid glass frame */}
        <div className="hero-liquid-glass rounded-[2rem] p-1">
          <div className="glass relative overflow-hidden rounded-[1.85rem] p-8">
            {/* Inner gradient wash */}
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, var(--color-accent-muted), transparent 65%)',
              }}
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center">
              {/* Avatar */}
              <motion.div
                className="hero-avatar-ring mb-6"
                variants={fadeIn}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="hero-avatar">
                  <span className="font-display text-3xl font-semibold tracking-tight text-foreground">
                    BN
                  </span>
                </div>
                <span
                  className="absolute bottom-1 right-1 size-3.5 rounded-full border-2 border-background bg-emerald-500"
                  aria-label="Available"
                />
              </motion.div>

              <motion.div className="text-center" variants={fadeIn}>
                <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Ben Nziza
                </p>
                <p className="mt-1 text-sm text-muted">Full Stack Developer</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Kigali, Rwanda
                </p>
              </motion.div>

              {/* Stats row */}
              <motion.div
                className="mt-8 grid w-full grid-cols-3 gap-3"
                variants={fadeIn}
              >
                {[
                  { label: 'Stack', value: 'Full' },
                  { label: 'Focus', value: 'Systems' },
                  { label: 'Base', value: 'Linux' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-xl px-3 py-2.5 text-center"
                  >
                    <p className="text-label mb-1">{stat.label}</p>
                    <p className="text-sm font-medium text-foreground">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Floating tech badges */}
        {floatingTechBadges.map((tech, index) => (
          <motion.div
            key={tech.name}
            className={cn(
              'hero-floating-badge absolute z-10 hidden md:block',
              tech.position,
            )}
            variants={floatingBadge}
            animate={createFloatTransition(tech.delay, 4.5 + index * 0.3)}
            whileHover={{
              scale: 1.08,
              boxShadow: 'var(--shadow-lg)',
              transition: { duration: 0.2 },
            }}
          >
            <span className="glass inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground-secondary shadow-sm">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
