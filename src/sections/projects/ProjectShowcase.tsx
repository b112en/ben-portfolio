import { motion } from 'framer-motion'
import { Badge } from '@/components/ui'
import type { Project } from '@/types'
import { featuredProjects } from '@/data'
import {
  cn,
  revealOnScroll,
  slideInLeft,
  slideInRight,
  staggerContainer,
} from '@/lib'
import { ProblemSolution } from './ProblemSolution'
import { TechStack } from './TechStack'
import { CaseStudyButton } from './CaseStudyButton'
import { ProjectVisual } from './ProjectVisual'

interface ProjectShowcaseProps {
  project: Project
  index: number
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const visualIndex = featuredProjects
    .slice(0, index)
    .filter((p) => !p.featured).length
  const isReversed = visualIndex % 2 !== 0
  const isFeatured = project.featured

  if (isFeatured) {
    return <FeaturedProjectShowcase project={project} />
  }

  return (
    <motion.article
      id={`case-study-${project.id}`}
      className="project-showcase"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={revealOnScroll}
    >
      <div
        className={cn(
          'grid items-center gap-12 lg:gap-16',
          'lg:grid-cols-2',
          isReversed && 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1',
        )}
      >
        {/* Content */}
        <motion.div
          className="space-y-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={isReversed ? slideInRight : slideInLeft}>
            <Badge variant="accent" className="mb-4">
              {project.tag}
            </Badge>
            <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-foreground">
              {project.title}
            </h3>
          </motion.div>

          <motion.div variants={isReversed ? slideInRight : slideInLeft}>
            <ProblemSolution
              problem={project.problem}
              solution={project.solution}
            />
          </motion.div>

          <motion.div className="space-y-4" variants={isReversed ? slideInRight : slideInLeft}>
            <p className="text-label">Technology</p>
            <TechStack technologies={project.techStack} />
          </motion.div>

          <motion.div variants={isReversed ? slideInRight : slideInLeft}>
            <CaseStudyButton projectId={project.id} />
          </motion.div>
        </motion.div>

        {/* Visual */}
        <ProjectVisual project={project} />
      </div>
    </motion.article>
  )
}

function FeaturedProjectShowcase({ project }: { project: Project }) {
  return (
    <motion.article
      id={`case-study-${project.id}`}
      className="project-showcase project-showcase--featured"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={revealOnScroll}
    >
      <div className="project-featured-glow" aria-hidden="true" />

      <div className="relative space-y-10">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={slideInLeft} className="flex flex-col items-center">
            <Badge variant="accent" className="mb-4 gap-2 px-3 py-1">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              {project.tag}
            </Badge>
            <span className="text-label mb-3 text-accent">
              Beyond Typical Student Work
            </span>
            <h3 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight text-foreground">
              {project.title}
            </h3>
          </motion.div>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
          <motion.div
            className="space-y-8 lg:col-span-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={slideInLeft}>
              <ProblemSolution
                problem={project.problem}
                solution={project.solution}
              />
            </motion.div>
            <motion.div className="space-y-4" variants={slideInLeft}>
              <p className="text-label">Technology</p>
              <TechStack technologies={project.techStack} accent />
            </motion.div>
            <motion.div variants={slideInLeft}>
              <CaseStudyButton projectId={project.id} />
            </motion.div>
          </motion.div>

          <div className="lg:col-span-3">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  )
}
