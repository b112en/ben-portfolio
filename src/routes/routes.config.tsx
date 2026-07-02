import type { RouteObject } from 'react-router-dom'
import { MainLayout } from '@/layouts'
import { HomePage } from '@/pages'
import { ROUTES } from './paths'

export const routeConfig: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
    ],
  },
]
