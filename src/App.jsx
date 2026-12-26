import { MotionConfig, LazyMotion, domMax } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import GlobalBackground from './components/GlobalBackground'
import SmoothScroll from './components/SmoothScroll'
import DeferredSections from './components/DeferredSections'
import { useSplash } from './lib/splash'

export default function App() {
  useSplash()

  return (
    // LazyMotion + `m` cargan solo el subset necesario de Motion (bundle inicial mucho
    // menor). domMax hace falta por el `drag` con el que se giran las cartas; ya no por
    // las layout animations, que se eliminaron junto con el modal de Proyectos.
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <GlobalBackground />
        {/* `clip` y no `hidden`: hidden crea un contenedor de scroll y rompe el `sticky` del
            mazo de Proyectos. */}
        <div className="relative min-h-[100svh] overflow-x-clip">
          <Navbar />
          <main>
            <Hero />
            <DeferredSections>
              <Projects />
              <Timeline />
              <Contact />
            </DeferredSections>
          </main>
          <Footer />
          <ScrollToTop />
          <Analytics />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
