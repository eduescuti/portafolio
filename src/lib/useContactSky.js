import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { createSky } from './contactSky'
import { OUT_OF_VIEW } from './usePauseAway'

/**
 * Prende el fondo de Contacto mientras la sección se ve y marca `data-in` la primera vez que
 * aparece, para las entradas. Con movimiento reducido no hay fondo: `sky.current` es `null`.
 */
export function useContactSky(root, canvas) {
  const reduce = useReducedMotion()
  const sky = useRef(null)

  useEffect(() => {
    const element = root.current
    // Lo que flota en la sección se pausa mientras no se ve (ver `usePauseAway`).
    if (reduce) {
      element.dataset.in = ''
      return undefined
    }
    sky.current = createSky(canvas.current)
    const observer = new IntersectionObserver(([entry]) => {
      sky.current[entry.isIntersecting ? 'start' : 'stop']()
      element.toggleAttribute('data-away', !entry.isIntersecting)
    }, OUT_OF_VIEW)
    const entrance = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        entrance.disconnect()
        element.dataset.in = ''
      },
      { rootMargin: '0px 0px -30% 0px' }
    )
    observer.observe(element)
    entrance.observe(element)
    return () => {
      observer.disconnect()
      entrance.disconnect()
      sky.current.destroy()
      sky.current = null
    }
  }, [root, canvas, reduce])

  return sky
}
