import { useCallback, useReducer, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { projects } from '../data/portfolio'
import { useLanguage } from '../context/LanguageContext'
import { jumpToProjects, useCardLink } from '../lib/useCardLink'
import { useMediaQuery } from '../lib/useDeviceCapabilities'
import ProjectsGrid from './ProjectsGrid'
import ProjectsShowcase from './ProjectsShowcase'

// El mazo se queda fijo con `sticky`, que sólo funciona si nadie de arriba lleva
// `overflow: hidden`. Sin soporte de `clip` la página usa hidden, así que va la grilla.
const canPin = typeof CSS !== 'undefined' && CSS.supports('overflow', 'clip')

/**
 * Sección de Proyectos: un mazo que pasa de a una figurita mientras se scrollea, o la grilla
 * con todas cuando el mazo no corresponde (ver `ProjectsGrid`). Acá vive lo que comparten: la
 * figurita abierta, la URL y el botón Atrás.
 */
export default function Projects() {
  const { t, lang } = useLanguage()
  const reduce = useReducedMotion()
  const tall = useMediaQuery('(min-height: 540px)')

  const [deepLink, setDeepLink] = useState(null)
  // Figurita abierta: { id, close }. Es una ref y no estado porque el único que la
  // consume es el listener de `popstate`; guardarla en estado re-renderizaría todas las
  // figuritas en cada apertura sin que ninguna cambie.
  const openCardRef = useRef(null)
  // La completa el mazo: lleva el scroll hasta un proyecto.
  const jumpRef = useRef(null)
  const [, refresh] = useReducer((n) => n + 1, 0)

  // Girar el teléfono puede cambiar de versión. Con una figurita abierta se espera a que la
  // cierren: cambiar en ese momento la haría desaparecer.
  const showcase = canPin && tall && !reduce
  const shownRef = useRef(showcase)
  if (!openCardRef.current) shownRef.current = showcase

  const handlePop = useCallback(() => {
    openCardRef.current?.close()
  }, [])

  const handleJump = useCallback((id) => {
    if (jumpRef.current) jumpRef.current(id)
    else jumpToProjects()
  }, [])

  const { pushCard, closeCardUrl } = useCardLink({
    projects,
    onDeepLink: setDeepLink,
    onPop: handlePop,
    onJump: handleJump,
  })

  const handleOpened = useCallback(
    (id, close, options) => {
      openCardRef.current = { id, close }
      if (options?.fromLink) {
        // La orden de abrir por link se consume una sola vez: si quedara colgada, un
        // remontaje volvería a abrir la figurita sola. La URL ya trae el parámetro, así que
        // tampoco hay que pushear otra entrada al historial.
        setDeepLink(null)
        return
      }
      pushCard(id)
    },
    [pushCard]
  )

  const handleClosed = useCallback(() => {
    openCardRef.current = null
    closeCardUrl()
    refresh()
  }, [closeCardUrl])

  const props = {
    projects,
    t,
    lang,
    deepLink,
    onOpened: handleOpened,
    onClosed: handleClosed,
  }
  return shownRef.current ? <ProjectsShowcase {...props} jumpRef={jumpRef} /> : <ProjectsGrid {...props} />
}
