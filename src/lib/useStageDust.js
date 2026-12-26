import { useEffect, useRef } from 'react'

/**
 * Las partículas que arman el título gigante de una sección fija. Se descargan cuando la
 * sección está por aparecer y se entregan al movimiento con `api.current.attachDust`.
 */
export function useStageDust({ refs, api, lang }) {
  const dustRef = useRef(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.className = 'h-full w-full'
    refs.dust.current.append(canvas)
    const motion = api.current
    let disposed = false
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        try {
          const { createTitleDust } = await import('./titleDust')
          if (disposed) return
          dustRef.current = createTitleDust(canvas, refs.title.current)
          api.current.attachDust(dustRef.current)
        } catch (error) {
          // Es decoración: si falla, el título se revela igual.
          if (import.meta.env.DEV) console.warn(error)
        }
      },
      { rootMargin: '60% 0px' }
    )
    observer.observe(refs.track.current)
    return () => {
      disposed = true
      observer.disconnect()
      motion.attachDust(null)
      dustRef.current?.destroy()
      dustRef.current = null
      canvas.remove()
    }
  }, [refs, api])

  // Al cambiar de idioma el título cambia de ancho; el observador puede no enterarse si el
  // alto y el ancho coinciden.
  useEffect(() => {
    dustRef.current?.refresh()
  }, [lang])
}
