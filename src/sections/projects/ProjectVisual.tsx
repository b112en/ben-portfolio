import type { Project } from '@/types'
import { TimetablingShowcase } from './showcases/TimetablingShowcase'
import { UbuzimaFunShowcase } from './showcases/UbuzimaFunShowcase'
import { StudyTrackShowcase } from './showcases/StudyTrackShowcase'
import { InfrastructureShowcase } from './showcases/InfrastructureShowcase'
import { TaxiBookingShowcase } from './showcases/TaxiBookingShowcase'

export function ProjectVisual({ project }: { project: Project }) {
  switch (project.variant) {
    case 'timetabling':
      return <TimetablingShowcase />
    case 'mobile':
      return <UbuzimaFunShowcase />
    case 'dashboard':
      return <StudyTrackShowcase />
    case 'infrastructure':
      return <InfrastructureShowcase />
    case 'booking':
      return <TaxiBookingShowcase />
    default:
      return null
  }
}
