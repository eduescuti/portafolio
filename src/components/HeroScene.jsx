import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// El texto y la foto entran primero; el mar aparece apenas terminan.
const ENTRANCE_MS = 900

/**
 * Mar de partículas detrás del contenido del Hero (ver `lib/particleSea.js`). El código se
 * descarga recién cuando terminó la entrada, y la animación corre sólo mientras el Hero
 * está en pantalla.
 */
export default function HeroScene({ contentRef, anchorRef }) {
  const layerRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    // El canvas se crea acá y no en el JSX: queda cedido al worker y no se puede reutilizar,
    // así que cada arranque necesita uno nuevo.
    const canvas = document.createElement('canvas')
    canvas.className = 'h-full w-full'
    layerRef.current.append(canvas)
    let scene = null
    let requested = false
    let visible = false
    let disposed = false
    let timer

    const load = async () => {
      try {
        const { createParticleSea } = await import('../lib/particleSea')
        if (disposed) return
        scene = createParticleSea(canvas, {
          content: contentRef.current,
          anchor: anchorRef.current.querySelector('[role="button"]') ?? anchorRef.current,
          animate: !reduce,
        })
        if (visible) scene?.start()
      } catch (error) {
        // Es decoración: si falla, el Hero queda como siempre.
        if (import.meta.env.DEV) console.warn(error)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) return scene?.stop()
      scene?.start()
      if (!requested) {
        requested = true
        timer = setTimeout(load, ENTRANCE_MS)
      }
    })
    observer.observe(canvas)

    return () => {
      disposed = true
      clearTimeout(timer)
      observer.disconnect()
      scene?.destroy()
      canvas.remove()
    }
  }, [reduce, contentRef, anchorRef])

  return (
    <div
      ref={layerRef}
      aria-hidden
      // Todo el alto del Hero y no el de la pantalla (svh): en el celular el Hero también mide
      // lo que ocupan las barras del navegador, y ahí quedaba una franja sin partículas.
      className="pointer-events-none absolute inset-0"
    />
  )
}
