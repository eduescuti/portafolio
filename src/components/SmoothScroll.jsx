import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { mountDeferredNow } from '../lib/deferredMount'
import { scrollToSection } from '../lib/scrollTo'

/**
 * Smooth-scroll inercial global con Lenis (decisión #H).
 * - Se desactiva si el usuario prefiere movimiento reducido.
 * - Intercepta los clicks en anclas (#id) para aterrizar con el offset correcto.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // En táctil/mobile el scroll nativo ya es fluido y acelerado; Lenis (JS + RAF)
    // pelea con el scroll táctil y es la causa principal del "scroll trabado" en celular.
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (prefersReduced || isTouch) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    window.__lenis = lenis

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Contacto mide justo una pantalla, pero la rueda casi nunca frena en su borde y quedaba
    // una franja de Trayectoria arriba. Si se frena cerca, la página termina de acomodarse.
    // Sólo en el sentido en que venía: nunca devuelve a quien se está yendo.
    let settleTimer
    const settleOnContact = () => {
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        const contact = document.getElementById('contact')
        if (!contact || window.innerWidth < 1024) return
        const { top } = contact.getBoundingClientRect()
        const arriving = lenis.direction > 0 && top > 1 && top < window.innerHeight * 0.25
        const returning = lenis.direction < 0 && top < -1 && top > -60
        if (arriving || returning) lenis.scrollTo(window.scrollY + top, { duration: 0.7 })
      }, 120)
    }
    const onWheel = () => {
      lenis.off('scroll', settleOnContact)
      lenis.on('scroll', settleOnContact)
    }
    window.addEventListener('wheel', onWheel, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(settleTimer)
      window.removeEventListener('wheel', onWheel)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  // La intercepción de anclas va fuera del efecto de Lenis a propósito: antes
  // vivía dentro y se salteaba en táctil/reduced-motion, así que ahí los links
  // del Hero (#projects, #contact) caían al scroll nativo y aterrizaban con el
  // padding entero de la sección como hueco. scrollToSection() ya elige por
  // dentro entre Lenis y el scroll nativo.
  useEffect(() => {
    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')
      if (!href || href === '#') return
      const id = href.slice(1)
      // El destino puede no estar montado todavía (ver DeferredSections).
      if (!document.getElementById(id)) mountDeferredNow()
      if (!document.getElementById(id)) return
      e.preventDefault()
      scrollToSection(id)
    }

    document.addEventListener('click', onAnchorClick)
    return () => document.removeEventListener('click', onAnchorClick)
  }, [])

  return null
}
