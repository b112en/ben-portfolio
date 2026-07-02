import { SectionContainer, SectionTitle } from '@/components/ui'
import { featuredProjects, projectsSection } from '@/data'
import { ProjectShowcase } from './ProjectShowcase'

export function FeaturedProjects() {
  return (
    <SectionContainer id="projects" className="project-section">
      <SectionTitle
        label={projectsSection.label}
        title={projectsSection.title}
        subtitle={projectsSection.subtitle}
        className="mb-20 max-w-3xl"
      />

      <div className="space-y-32 sm:space-y-40">
        {featuredProjects.map((project, index) => (
          <ProjectShowcase key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionContainer>
  )
}
