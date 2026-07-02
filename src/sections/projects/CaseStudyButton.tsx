import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui'

interface CaseStudyButtonProps {
  projectId: string
  label?: string
}

export function CaseStudyButton({
  projectId,
  label = 'View Case Study',
}: CaseStudyButtonProps) {
  return (
    <Button
      href={`#case-study-${projectId}`}
      variant="outline"
      className="group"
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Button>
  )
}
