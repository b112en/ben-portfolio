import { Badge } from '@/components/ui'

interface TechStackProps {
  technologies: string[]
  accent?: boolean
}

export function TechStack({ technologies, accent = false }: TechStackProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <Badge
          key={tech}
          variant={accent ? 'accent' : 'outline'}
          className="px-3 py-1 text-[0.65rem]"
        >
          {tech}
        </Badge>
      ))}
    </div>
  )
}
