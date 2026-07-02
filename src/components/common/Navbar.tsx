import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { mainNavItems, siteConfig } from '@/data'
import { Container, Button } from '@/components/ui'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { cn, mobileMenuVariants, navItemVariants, staggerContainerFast } from '@/lib'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-border-subtle">
        <Container>
          <nav
            className="flex h-16 items-center justify-between"
            aria-label="Main navigation"
          >
            <NavLink
              to="/"
              className="font-display text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-70"
              onClick={closeMenu}
            >
              {siteConfig.name}
            </NavLink>

            {/* Desktop navigation */}
            <div className="hidden items-center gap-1 md:flex">
              <ul className="flex items-center gap-1">
                {mainNavItems.map((item) => (
                  <li key={item.href}>
                    <NavItemLink item={item} onNavigate={closeMenu} />
                  </li>
                ))}
              </ul>
              <div className="ml-4 flex items-center gap-1 border-l border-border-subtle pl-4">
                <ThemeToggle />
              </div>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-1 md:hidden">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                className="size-9 p-0"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </Button>
            </div>
          </nav>
        </Container>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="overflow-hidden border-t border-border-subtle md:hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Container className="py-4">
                <motion.ul
                  className="flex flex-col gap-1"
                  variants={staggerContainerFast}
                  initial="hidden"
                  animate="visible"
                >
                  {mainNavItems.map((item) => (
                    <motion.li key={item.href} variants={navItemVariants}>
                      <NavItemLink
                        item={item}
                        onNavigate={closeMenu}
                        className="block rounded-lg px-3 py-2.5"
                      />
                    </motion.li>
                  ))}
                </motion.ul>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

interface NavItemLinkProps {
  item: (typeof mainNavItems)[number]
  onNavigate: () => void
  className?: string
}

function NavItemLink({ item, onNavigate, className }: NavItemLinkProps) {
  const linkClass = cn(
    'text-sm text-muted transition-colors hover:text-foreground',
    className,
  )

  if (item.href.includes('#')) {
    return (
      <a href={item.href} className={linkClass} onClick={onNavigate}>
        {item.label}
      </a>
    )
  }

  return (
    <NavLink
      to={item.href}
      className={({ isActive }) =>
        cn(linkClass, isActive && 'font-medium text-foreground')
      }
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  )
}
