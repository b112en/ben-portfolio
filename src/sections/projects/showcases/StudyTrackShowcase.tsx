import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Clock, TrendingUp } from 'lucide-react'
import { GlassCard } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

const tasks = [
  { title: 'Algorithms Assignment', due: 'Today', done: true },
  { title: 'Database Design Review', due: 'Tomorrow', done: false },
  { title: 'Group Project Sync', due: 'Fri', done: false },
]

const metrics = [
  { label: 'Tasks Done', value: '24', trend: '+12%' },
  { label: 'Focus Hours', value: '18h', trend: '+8%' },
  { label: 'On Track', value: '92%', trend: '+3%' },
]

export function StudyTrackShowcase() {
  return (
    <motion.div
      className="project-showcase-visual"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <GlassCard padding="lg" className="overflow-hidden">
        <div className="project-dashboard">
          {/* Sidebar */}
          <div className="project-dashboard-sidebar hidden sm:block">
            <div className="placeholder-block mb-4 h-6 w-20 rounded" />
            {['Dashboard', 'Tasks', 'Calendar', 'Notes'].map((item, i) => (
              <div
                key={item}
                className={`mb-2 rounded-md px-3 py-2 text-xs ${
                  i === 0
                    ? 'bg-accent-muted font-medium text-accent'
                    : 'text-muted'
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Main */}
          <div className="project-dashboard-main flex-1 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-label mb-1">Dashboard</p>
                <p className="text-sm font-semibold text-foreground">
                  Academic Overview
                </p>
              </div>
              <div className="placeholder-block h-8 w-8 rounded-full" />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  className="rounded-xl border border-border-subtle bg-background-subtle/60 p-3"
                  variants={fadeUp}
                  whileHover={{ y: -2 }}
                >
                  <p className="text-label mb-1">{metric.label}</p>
                  <p className="text-lg font-semibold tracking-tight text-foreground">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.65rem] text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="size-3" />
                    {metric.trend}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Task list */}
            <div className="rounded-xl border border-border-subtle bg-background/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-medium text-foreground">
                  Today&apos;s Tasks
                </p>
                <Clock className="size-3.5 text-muted" />
              </div>
              <div className="space-y-2.5">
                {tasks.map((task) => (
                  <motion.div
                    key={task.title}
                    className="flex items-center gap-3 rounded-lg bg-background-muted/40 px-3 py-2.5"
                    variants={fadeUp}
                    whileHover={{ x: 4 }}
                  >
                    {task.done ? (
                      <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    ) : (
                      <Circle className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <span
                      className={`flex-1 text-xs ${task.done ? 'text-muted line-through' : 'text-foreground'}`}
                    >
                      {task.title}
                    </span>
                    <span className="text-[0.65rem] text-muted">{task.due}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Chart placeholder */}
            <div className="rounded-xl border border-border-subtle bg-background-subtle/40 p-4">
              <p className="text-label mb-3">Weekly Productivity</p>
              <div className="flex h-20 items-end justify-between gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t bg-accent/20"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <div
                      className="w-full rounded-t bg-accent/60"
                      style={{ height: '100%' }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
