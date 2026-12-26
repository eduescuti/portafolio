import { Children, startTransition, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { registerDeferredMount } from '../lib/deferredMount'

// Lo que tarda la entrada del Hero, incluido el balanceo de la carta (0.8s + 1.2s).
const HERO_ENTRANCE_MS = 2000
// Respiro entre una sección y la siguiente, para que se pinten frames en el medio.
const STEP_MS = 60

/**
 * Hay cargas que no arrancan mirando el Hero: un link directo a una carta, un ancla, o
 * una recarga / "Atrás" en la que el navegador restaura el scroll. Ahí diferir sólo
 * estorba, así que se monta todo de entrada.
 */
function startsBelowHero() {
  const { hash, search } = window.location
  if (hash || new URLSearchParams(search).has('card')) return true
  const type = performance.getEntriesByType('navigation')[0]?.type
  return type === 'reload' || type === 'back_forward'
}

/**
 * Monta sus hijos de a uno cuando el Hero terminó de entrar, o apenas el visitante
 * empieza a scrollear. Montar todo junto con el Hero le robaba frames a su animación.
 *
 * Va con `startTransition` para que React arme cada sección en tramos cortos y no bloquee
 * el scroll ni las animaciones.
 */
export default function DeferredSections({ children }) {
  const sections = Children.toArray(children)
  const total = sections.length
  const [mounted, setMounted] = useState(() => (startsBelowHero() ? total : 0))
  const pending = mounted < total

  useEffect(
    () => registerDeferredMount(() => flushSync(() => setMounted(total))),
    [total]
  )

  useEffect(() => {
    if (!pending) return

    // Idempotente: un mismo gesto dispara `wheel` y `scroll`, y sólo debe avanzar un paso.
    const next = () => startTransition(() => setMounted((n) => Math.max(n, mounted + 1)))
    const timer = setTimeout(next, mounted === 0 ? HERO_ENTRANCE_MS : STEP_MS)
    if (mounted > 0) return () => clearTimeout(timer)

    // `touchmove` y no `touchstart`: un toque en la carta del Hero no es scrollear, y
    // montar secciones justo ahí le pesaría a la apertura de la carta.
    const events = ['wheel', 'touchmove', 'keydown', 'scroll']
    events.forEach((e) => window.addEventListener(e, next, { passive: true, once: true }))
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, next))
    }
  }, [mounted, pending, total])

  return (
    <>
      {sections.slice(0, mounted)}
      {/* Reserva alto mientras falte algo: sin esto la página no scrollearía, el footer
          aparecería pegado al Hero y la barra de scroll entraría de golpe, corriéndolo. */}
      {pending && <div aria-hidden className="h-[300vh]" />}
    </>
  )
}
