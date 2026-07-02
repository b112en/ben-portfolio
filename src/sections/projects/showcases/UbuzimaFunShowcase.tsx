import { motion } from 'framer-motion'
import { Award, Star, Trophy, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

const achievements = [
  { icon: Star, label: 'First Quiz', color: 'text-amber-500' },
  { icon: Trophy, label: 'Health Hero', color: 'text-accent' },
  { icon: Award, label: '7-Day Streak', color: 'text-emerald-500' },
  { icon: Zap, label: 'Speed Learner', color: 'text-violet-500' },
]

const levels = [
  { level: 1, title: 'Beginner', progress: 100 },
  { level: 2, title: 'Explorer', progress: 72 },
  { level: 3, title: 'Scholar', progress: 35 },
]

export function UbuzimaFunShowcase() {
  return (
    <motion.div
      className="project-showcase-visual flex justify-center"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="relative w-full max-w-[280px]">
        {/* Phone frame */}
        <motion.div
          className="project-phone-mockup"
          variants={fadeUp}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <div className="project-phone-notch" aria-hidden="true" />
          <div className="project-phone-screen space-y-5 p-5">
            <div>
              <p className="text-label mb-1">Level 12</p>
              <p className="font-display text-lg font-semibold text-foreground">
                Health Explorer
              </p>
            </div>

            {/* XP bar */}
            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-muted">XP Progress</span>
                <span className="font-medium text-accent">2,450 / 3,000</span>
              </div>
              <div className="project-xp-track">
                <motion.div
                  className="project-xp-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: '82%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
                />
              </div>
            </div>

            {/* Quiz card */}
            <GlassCard padding="sm" className="!rounded-xl">
              <p className="text-xs font-medium text-foreground">Daily Quiz</p>
              <p className="mt-1 text-[0.65rem] text-muted">
                Nutrition &amp; Wellness
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-background-muted">
                <div className="h-full w-3/5 rounded-full bg-accent" />
              </div>
            </GlassCard>

            {/* Achievements */}
            <div>
              <p className="text-label mb-2">Achievements</p>
              <div className="grid grid-cols-4 gap-2">
                {achievements.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-1 rounded-lg bg-background-muted/60 p-2"
                    >
                      <Icon className={`size-4 ${item.color}`} />
                      <span className="text-[0.55rem] text-center leading-tight text-muted">
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating level cards */}
        {levels.map((lvl, i) => (
          <motion.div
            key={lvl.level}
            className="project-float-card glass absolute hidden sm:block"
            style={{
              top: `${15 + i * 28}%`,
              right: i % 2 === 0 ? '-12%' : undefined,
              left: i % 2 !== 0 ? '-14%' : undefined,
            }}
            variants={fadeUp}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          >
            <p className="text-label">Lvl {lvl.level}</p>
            <p className="text-xs font-medium text-foreground">{lvl.title}</p>
            <div className="mt-1.5 h-1 w-16 rounded-full bg-background-muted">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${lvl.progress}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
