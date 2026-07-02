import { motion } from 'framer-motion'
import { Database, Brain, Server, Layout } from 'lucide-react'
import { GlassCard } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

const nodes = [
  { label: 'Vue.js Frontend', icon: Layout, x: 40, y: 45 },
  { label: 'Spring Boot API', icon: Server, x: 220, y: 30 },
  { label: 'OR-Tools Solver', icon: Brain, x: 120, y: 165 },
  { label: 'PostgreSQL', icon: Database, x: 260, y: 175 },
]

const connections = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 1, to: 3 },
]

export function TimetablingShowcase() {
  return (
    <motion.div
      className="project-showcase-visual"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <GlassCard padding="lg" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, var(--color-accent-muted), transparent 60%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mb-6">
          <p className="text-label mb-1">System Architecture</p>
          <p className="text-sm font-medium text-foreground">
            Constraint-based scheduling pipeline
          </p>
        </div>

        <div className="project-arch-diagram relative aspect-[4/3] w-full rounded-xl border border-border-subtle bg-background-subtle/80">
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 400 300"
            aria-hidden="true"
          >
            {connections.map((conn, i) => {
              const from = nodes[conn.from]
              const to = nodes[conn.to]
              return (
                <line
                  key={i}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className="project-arch-line"
                  strokeWidth="1.5"
                />
              )
            })}
          </svg>

          {nodes.map((node) => {
            const Icon = node.icon
            return (
              <motion.div
                key={node.label}
                className="project-arch-node glass absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(node.x / 400) * 100}%`, top: `${(node.y / 300) * 100}%` }}
                variants={fadeUp}
                whileHover={{ scale: 1.05, boxShadow: 'var(--shadow-lg)' }}
              >
                <Icon className="mb-1.5 size-4 text-accent" />
                <span className="text-[0.65rem] font-medium leading-tight text-foreground-secondary">
                  {node.label}
                </span>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {['Constraints', 'Optimization', 'Generation'].map((step, i) => (
            <motion.div
              key={step}
              className="rounded-lg border border-border-subtle bg-background-muted/50 px-3 py-2.5 text-center"
              variants={fadeUp}
            >
              <p className="text-label mb-1">Step {i + 1}</p>
              <p className="text-xs font-medium text-foreground">{step}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  )
}
