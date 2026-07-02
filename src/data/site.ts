import type { NavItem, SiteConfig, SocialLink } from '@/types'

export const siteConfig: SiteConfig = {
  name: 'Ben Nziza',
  title: 'Ben Nziza — Full Stack Developer',
  description:
    'Full Stack Developer building intelligent software, scalable systems, and meaningful digital experiences.',
  email: 'hello@bennziza.com',
}

export const mainNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export const footerNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
]
