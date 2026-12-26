import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

// Cuánto se atrasan la foto y el texto cuando el Hero terminó de irse.
const PHOTO = 80
const TEXT = 40

/** Parallax del Hero. Sólo escucha el scroll mientras el Hero está en pantalla. */
export function useHeroParallax(ref, disabled) {
  const photoY = useMotionValue(0)
  const textY = useMotionValue(0)

  useEffect(() => {
    if (disabled) {
      photoY.set(0)
      textY.set(0)
      return undefined
    }
    const section = ref.current
    let height = 1
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / height))
      photoY.set(progress * PHOTO)
      textY.set(progress * TEXT)
    }
    const resize = new ResizeObserver(() => {
      height = section.offsetHeight || 1
      update()
    })
    const observer = new IntersectionObserver(([entry]) => {
      const method = entry.isIntersecting ? 'addEventListener' : 'removeEventListener'
      window[method]('scroll', update, { passive: true })
      update()
    })
    resize.observe(section)
    observer.observe(section)
    return () => {
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [ref, disabled, photoY, textY])

  return { photoY, textY }
}
