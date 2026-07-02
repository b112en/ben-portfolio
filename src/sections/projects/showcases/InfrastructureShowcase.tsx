import { motion } from 'framer-motion'
import {
  Container,
  Globe,
  Lock,
  Server,
  Shield,
  Workflow,
} from 'lucide-react'
import { GlassCard } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/lib'

const servers = [
  { label: 'App Server', sub: 'Ubuntu', x: '8%', y: '20%' },
  { label: 'App Server', sub: 'CentOS', x: '38%', y: '20%' },
  { label: 'Load Balancer', sub: 'Nginx', x: '68%', y: '20%' },
]

const dockerServices = [
  'API Container',
  'Web Container',
  'DB Container',
  'Cache Container',
]

const securityFeatures = [
  { icon: Shield, label: 'WAF Protection', desc: 'ModSecurity' },
  { icon: Lock, label: 'SSL/TLS', desc: 'End-to-end encryption' },
  { icon: Globe, label: 'Traefik', desc: 'Reverse proxy routing' },
]

const deploySteps = [
  'Build & Push',
  'Orchestrate',
  'Route Traffic',
  'Monitor',
]

export function InfrastructureShowcase() {
  return (
    <motion.div
      className="project-showcase-visual"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="project-infra-showcase rounded-[2rem] border border-accent/20 bg-gradient-to-br from-accent-muted/30 via-background-subtle to-background p-1">
        <GlassCard padding="lg" className="!rounded-[1.85rem]">
          {/* Architecture layer */}
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <Server className="size-4 text-accent" />
              <p className="text-sm font-semibold text-foreground">
                Multi-Server Architecture
              </p>
            </div>

            <div className="project-infra-diagram relative aspect-[16/7] w-full rounded-xl border border-border-subtle bg-background/60">
              {servers.map((srv) => (
                <motion.div
                  key={`${srv.label}-${srv.sub}`}
                  className="project-infra-node glass absolute"
                  style={{ left: srv.x, top: srv.y }}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05 }}
                >
                  <Server className="mb-1 size-4 text-accent" />
                  <p className="text-[0.65rem] font-medium text-foreground">
                    {srv.label}
                  </p>
                  <p className="text-[0.55rem] text-muted">{srv.sub}</p>
                </motion.div>
              ))}

              <div className="project-infra-traefik glass absolute left-1/2 top-[55%] -translate-x-1/2">
                <Workflow className="mb-1 size-4 text-accent" />
                <p className="text-[0.65rem] font-medium">Traefik Gateway</p>
              </div>

              <svg
                className="absolute inset-0 size-full"
                viewBox="0 0 400 140"
                aria-hidden="true"
              >
                <line x1="80" y1="55" x2="200" y2="90" className="project-arch-line" />
                <line x1="200" y1="55" x2="200" y2="90" className="project-arch-line" />
                <line x1="320" y1="55" x2="200" y2="90" className="project-arch-line" />
              </svg>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Docker ecosystem */}
            <motion.div variants={fadeUp}>
              <div className="mb-3 flex items-center gap-2">
                <Container className="size-4 text-accent" />
                <p className="text-sm font-semibold text-foreground">
                  Docker Ecosystem
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {dockerServices.map((svc, i) => (
                  <motion.div
                    key={svc}
                    className="rounded-lg border border-accent/15 bg-accent-muted/30 px-3 py-2.5"
                    whileHover={{ borderColor: 'var(--color-accent)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-1 flex items-center gap-1.5">
                      <div
                        className={`size-1.5 rounded-full ${i === 0 ? 'bg-emerald-500' : 'bg-accent'}`}
                      />
                      <span className="text-[0.65rem] font-medium text-foreground">
                        {svc}
                      </span>
                    </div>
                    <p className="text-[0.55rem] text-muted">Running</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Security */}
            <motion.div variants={fadeUp}>
              <div className="mb-3 flex items-center gap-2">
                <Shield className="size-4 text-accent" />
                <p className="text-sm font-semibold text-foreground">
                  Security Layer
                </p>
              </div>
              <div className="space-y-2">
                {securityFeatures.map((feat) => {
                  const Icon = feat.icon
                  return (
                    <div
                      key={feat.label}
                      className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background-subtle/50 px-3 py-2.5"
                    >
                      <div className="flex size-8 items-center justify-center rounded-lg bg-accent-muted">
                        <Icon className="size-4 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          {feat.label}
                        </p>
                        <p className="text-[0.65rem] text-muted">{feat.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Deployment workflow */}
          <motion.div className="mt-8" variants={fadeUp}>
            <p className="text-label mb-3">Deployment Workflow</p>
            <div className="flex flex-wrap items-center gap-2">
              {deploySteps.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="rounded-lg border border-border-subtle bg-background-muted/50 px-3 py-2">
                    <p className="text-[0.65rem] font-medium text-foreground">
                      {step}
                    </p>
                  </div>
                  {i < deploySteps.length - 1 && (
                    <span className="text-muted-foreground">→</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </motion.div>
  )
}
