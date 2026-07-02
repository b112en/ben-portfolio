import { ArrowRight } from 'lucide-react'

interface ProblemSolutionProps {
  problem: string
  solution: string
}

export function ProblemSolution({ problem, solution }: ProblemSolutionProps) {
  return (
    <div className="space-y-6">
      <div className="project-flow-block">
        <p className="text-label mb-2">Problem</p>
        <p className="text-body leading-relaxed">{problem}</p>
      </div>

      <div className="project-flow-connector" aria-hidden="true">
        <div className="project-flow-line" />
        <ArrowRight className="size-4 text-accent" />
      </div>

      <div className="project-flow-block project-flow-block--solution">
        <p className="text-label mb-2 text-accent">Solution</p>
        <p className="text-body leading-relaxed">{solution}</p>
      </div>
    </div>
  )
}
