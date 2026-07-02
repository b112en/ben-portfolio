import type { RouteObject } from 'react-router-dom'

export type AppRoute = RouteObject & {
  meta?: {
    title?: string
    description?: string
  }
}
