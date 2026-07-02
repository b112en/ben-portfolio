import { Container } from '@/components/ui'
import { HeroContent } from './HeroContent'
import { HeroProfile } from './HeroProfile'
import { TechStrip } from './TechStrip'

export function Hero() {
  return (
    <section className="hero-section relative" aria-label="Introduction">
      <Container className="relative pt-12 pb-8 sm:pt-20 sm:pb-12 lg:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <HeroContent />
          <HeroProfile />
        </div>
      </Container>

      <TechStrip />
    </section>
  )
}
