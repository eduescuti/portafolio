import { useLayoutEffect, useRef, useState } from 'react'
import { cardPose, clamp01, offsetOf, positionAt } from './deckMotion'
import { scrollToY } from './scrollTo'
import { layerWhile, measureTitle, paintTitle, show } from './stageTitle'
import { OUT_OF_VIEW } from './usePauseAway'

// Sin scrollear durante este rato, una carta a mitad de camino termina de acomodarse sola.
const IDLE_MS = 150
// Qué tan rápido lo que se ve alcanza al scroll, y al soltarlo.
const FOLLOW = 13
const SETTLE = 6
const DESKTOP = 1024

const approach = (from, to, speed, seconds) => from + (to - from) * (1 - Math.exp(-seconds * speed))

/**
 * Conecta el scroll con el mazo. Escribe los estilos directo en los elementos, sin pasar por
 * React: son varias capas por cuadro. React sólo se entera de qué proyecto quedó al frente.
 *
 * `refs`: track (la sección alta), stage (la pantalla fija), slot (el hueco de la carta),
 * title, small (el título chico), intro (etiqueta y bajada), chrome (indicador y atajo) y las
 * listas cards, shades, panels y glows.
 */
export function useProjectDeck({ refs, count }) {
  const [current, setCurrent] = useState(0)
  const api = useRef({ goTo: () => {}, hover: () => {}, attachDust: () => {} })

  useLayoutEffect(() => {
    const { track, stage, slot, title, small } = refs
    const root = document.documentElement
    let box = null
    let position = null
    let gather = 0
    let flat = 0
    let flatGoal = 0
    let front = 0
    let frame = 0
    let last = 0
    let scrolledAt = 0
    let visible = false
    let dust = null

    const measure = () => {
      const origin = stage.current.getBoundingClientRect()
      const card = slot.current.getBoundingClientRect()
      const desktop = window.innerWidth >= DESKTOP
      const height = window.innerHeight
      const top = card.top - origin.top
      box = {
        desktop,
        // Alto de pantalla que usan los tramos: el mismo con el que CSS arma la sección.
        screen:
          (track.current.offsetHeight - stage.current.offsetHeight) /
          Number.parseFloat(track.current.dataset.length),
        card: {
          width: card.width,
          height: card.height,
          exit: top + card.height * 1.35,
          enter: height * (desktop ? 0.8 : 0.77) - top,
          lean: desktop ? 1 : 0.6,
        },
        title: measureTitle(title.current, small.current),
      }
    }

    const paint = (still = false) => {
      paintTitle(refs, box.title, gather, clamp01(position + 1))

      for (let i = 0; i < count; i += 1) {
        const pose = cardPose(i, position, box.card, flat)
        const card = refs.cards.current[i]
        if (pose) card.style.transform = pose.transform
        show(card, pose?.opacity ?? 0, 'transform, opacity')
        // Se apaga junto con la carta: con `visible` se vería aunque ella esté escondida.
        show(refs.shades.current[i], pose?.shade ?? 0, 'opacity')
        const distance = Math.abs(i - position)
        const panel = refs.panels.current[i]
        if (show(panel, clamp01(1.12 - distance * 2.24))) {
          panel.style.transform = `translate3d(0,${((i - position) * 70).toFixed(1)}px,0)`
          layerWhile(panel, !still)
        } else layerWhile(panel, false)
        show(refs.glows.current[i], clamp01(1 - distance), 'opacity')
      }

      const next = Math.min(count - 1, Math.max(0, Math.round(position)))
      if (next !== front) {
        front = next
        setCurrent(next)
      }
      dust?.update(gather, position + 1)
    }

    const tick = (now) => {
      const seconds = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      const { top, bottom } = track.current.getBoundingClientRect()
      const height = window.innerHeight
      const scrolled = -top / box.screen
      const idle = now - scrolledAt > IDLE_MS
      const exact = positionAt(Math.max(0, scrolled), count, box.desktop)
      const goal = idle ? Math.round(exact) : exact
      const gatherGoal = clamp01((height * 0.82 - top) / (height * 0.76))

      if (position === null) {
        position = goal
        gather = gatherGoal
      } else {
        position = approach(position, goal, idle ? SETTLE : FOLLOW, seconds)
        gather = approach(gather, gatherGoal, FOLLOW, seconds)
      }
      flat = approach(flat, flatGoal, 9, seconds)
      // Con 0,999 todavía quedaría un puñado de partículas sobre la última letra.
      if (Math.abs(gather - gatherGoal) < 0.002) gather = gatherGoal
      const still =
        idle &&
        Math.abs(position - goal) < 0.0008 &&
        gather === gatherGoal &&
        Math.abs(flat - flatGoal) < 0.004
      if (still) {
        position = goal
        flat = flatGoal
      }
      paint(still)
      // Mientras el mazo ocupa la pantalla, la flecha de volver arriba tapa los botones.
      root.toggleAttribute('data-deck-pinned', position > -0.6 && bottom > height * 0.9)
      frame = still ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (frame || !visible) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      scrolledAt = performance.now()
      wake()
    }

    api.current = {
      goTo(index, { instant = false } = {}) {
        measure()
        const top = track.current.getBoundingClientRect().top + window.scrollY
        scrollToY(Math.round(top + offsetOf(index, box.desktop) * box.screen), { instant })
        if (!instant) return
        // Un link directo abre la carta enseguida: el mazo ya tiene que estar en su lugar.
        position = null
        const wasVisible = visible
        visible = true
        cancelAnimationFrame(frame)
        tick(performance.now())
        visible = wasVisible
      },
      hover(on) {
        flatGoal = on ? 1 : 0
        wake()
      },
      attachDust(next) {
        dust = next
        dust?.update(gather, (position ?? -1) + 1)
        if (visible) dust?.start()
      },
    }

    measure()
    position = -1
    paint()
    position = null

    const resize = new ResizeObserver(() => {
      measure()
      wake()
    })
    ;[stage.current, title.current, slot.current].forEach((element) => resize.observe(element))

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        window.addEventListener('scroll', onScroll, { passive: true })
        dust?.start()
        onScroll()
      } else {
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(frame)
        frame = 0
        dust?.stop()
        root.removeAttribute('data-deck-pinned')
      }
    }, OUT_OF_VIEW)
    observer.observe(track.current)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      resize.disconnect()
      observer.disconnect()
      root.removeAttribute('data-deck-pinned')
    }
    // `refs` es siempre el mismo objeto.
  }, [refs, count])

  return { current, api }
}
