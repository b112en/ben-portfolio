import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, Outlet } from 'react-router-dom'
import { Footer, Navbar } from '@/components/common'
import { AskBenAI } from '@/features/ai'
import { pageTransition } from '@/lib'

export function MainLayout() {
  const location = useLocation()

  return (
    <div className="bg-mesh flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AskBenAI />
    </div>
  )
}
