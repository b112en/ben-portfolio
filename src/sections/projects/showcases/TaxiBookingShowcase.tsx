import { motion } from 'framer-motion'
import { Car, MapPin, User, Calculator } from 'lucide-react'
import { GlassCard } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

const classes = [
  { name: 'Driver', icon: User, fields: ['id', 'name', 'vehicle', 'status'] },
  { name: 'Booking', icon: MapPin, fields: ['pickup', 'dropoff', 'fare', 'driver'] },
  { name: 'FareCalculator', icon: Calculator, fields: ['distance', 'rate', 'total'] },
]

const flow = ['Create Booking', 'Assign Driver', 'Calculate Fare', 'Complete Trip']

export function TaxiBookingShowcase() {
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
          className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-accent-muted opacity-60 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative mb-6 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-accent-muted">
            <Car className="size-5 text-accent" />
          </div>
          <div>
            <p className="text-label mb-0.5">OOP Architecture</p>
            <p className="text-sm font-semibold text-foreground">
              Object-oriented booking system
            </p>
          </div>
        </div>

        {/* Class diagram */}
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {classes.map((cls) => {
            const Icon = cls.icon
            return (
              <motion.div
                key={cls.name}
                className="rounded-xl border border-border-subtle bg-background-subtle/60 p-4"
                variants={fadeUp}
                whileHover={{ y: -3, boxShadow: 'var(--shadow-md)' }}
              >
                <div className="mb-3 flex items-center gap-2 border-b border-border-subtle pb-2">
                  <Icon className="size-3.5 text-accent" />
                  <span className="font-mono text-xs font-semibold text-foreground">
                    {cls.name}
                  </span>
                </div>
                <ul className="space-y-1">
                  {cls.fields.map((field) => (
                    <li
                      key={field}
                      className="font-mono text-[0.65rem] text-muted"
                    >
                      - {field}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* Booking flow */}
        <div className="rounded-xl border border-dashed border-border bg-background-muted/30 p-4">
          <p className="text-label mb-3">Booking Flow</p>
          <div className="flex flex-wrap items-center gap-2">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-md bg-foreground px-2.5 py-1 font-mono text-[0.65rem] text-background">
                  {step}
                </span>
                {i < flow.length - 1 && (
                  <span className="text-muted-foreground text-xs">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sample output */}
        <motion.div
          className="mt-4 rounded-lg border border-border-subtle bg-background px-4 py-3 font-mono text-xs"
          variants={fadeUp}
        >
          <p className="text-muted">
            <span className="text-accent">Booking</span> #1042 → Driver assigned
          </p>
          <p className="mt-1 text-foreground-secondary">
            Fare: <span className="text-foreground">RWF 4,500</span> · Distance: 8.2
            km
          </p>
        </motion.div>
      </GlassCard>
    </motion.div>
  )
}
