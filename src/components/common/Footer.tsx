import { motion } from 'framer-motion'
import { footerNavItems, siteConfig, socialLinks } from '@/data'
import { Container } from '@/components/ui'
import { fadeIn } from '@/lib'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-background-subtle/50">
      <Container className="py-16">
        <motion.div
          className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <div className="max-w-xs space-y-3">
            <p className="font-display text-sm font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="text-body text-sm">{siteConfig.description}</p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16">
            <nav aria-label="Footer navigation">
              <p className="text-label mb-4">Navigation</p>
              <ul className="space-y-2.5">
                {footerNavItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Social links">
              <p className="text-label mb-4">Connect</p>
              <ul className="space-y-2.5">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} {siteConfig.name}
          </p>
          <p className="text-xs text-muted-foreground">
            Designed with care
          </p>
        </div>
      </Container>
    </footer>
  )
}
