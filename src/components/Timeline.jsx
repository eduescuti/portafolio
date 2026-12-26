import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { timeline, profile } from '../data/portfolio'
import { useLanguage } from '../context/LanguageContext'
import { yearsSince } from '../lib/careerStats'
import { useMediaQuery } from '../lib/useDeviceCapabilities'
import JourneyGraph from './JourneyGraph'
import JourneyList from './JourneyList'

// Igual que en Proyectos: lo fijo necesita `sticky`, que se rompe sin `overflow: clip`.
const canPin = typeof CSS !== 'undefined' && CSS.supports('overflow', 'clip')

/**
 * Trayectoria: el recorrido como ramas de Git que avanzan con el scroll (`JourneyGraph`), o la
 * versión quieta cuando no corresponde (`JourneyList`).
 */
export default function Timeline() {
  const { t, lang } = useLanguage()
  const reduce = useReducedMotion()
  const tall = useMediaQuery('(min-height: 540px)')
  const pinned = canPin && tall && !reduce
  const Journey = pinned ? JourneyGraph : JourneyList

  const experience = useMemo(() => {
    const years = yearsSince(profile.experienceStart)
    const digits = { maximumFractionDigits: 1 }
    const value = years.toLocaleString(lang === 'es' ? 'es-AR' : 'en-US', digits)
    return {
      years,
      value,
      label: lang === 'es' ? `${value} años de experiencia de trabajo` : `${value} years of work experience`,
    }
  }, [lang])

  return (
    <section id="timeline" data-landing={pinned ? 'top' : undefined} className="border-t border-white/5">
      <Journey stages={timeline} experience={experience} t={t} lang={lang} />
    </section>
  )
}
