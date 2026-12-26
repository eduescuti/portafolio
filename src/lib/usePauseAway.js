import { useEffect } from 'react'

/**
 * Opciones del observador para saber si una sección se ve. Con el margen, la que quedó justo
 * pegada al borde de la pantalla cuenta como afuera; sin él, seguiría animándose sin verse.
 */
export const OUT_OF_VIEW = { rootMargin: '-2px 0px' }

/**
 * Marca `data-away` mientras el elemento está fuera de pantalla. Con eso el CSS pone en pausa
 * sus animaciones sin fin: aunque no se vean, el navegador las sigue calculando cuadro a cuadro.
 */
export function usePauseAway(ref) {
  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-away', !entry.isIntersecting)
    }, OUT_OF_VIEW)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
