export type ProjectVariant =
  | 'timetabling'
  | 'mobile'
  | 'dashboard'
  | 'infrastructure'
  | 'booking'

export interface Project {
  id: string
  title: string
  tag: string
  problem: string
  solution: string
  techStack: string[]
  variant: ProjectVariant
  featured?: boolean
}
