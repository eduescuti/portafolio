import { useLayoutEffect, useRef, useState } from 'react'
import { clamp01 } from './deckMotion'
import { heightAt, journeyAt, journeyLength, journeyOffset, pulledPath, settleAt } from './gitGraph'
import { scrollToY } from './scrollTo'
import { layerWhile, measureTitle, paintTitle, show } from './stageTitle'
import { OUT_OF_VIEW } from './usePauseAway'

const IDLE_MS = 150
const FOLLOW = 11
const SETTLE = 5
// El resorte con el que un commit vuelve a su lugar.
const STIFFNESS = 210
const DAMPING = 9
// Un toque lo hace saltar, como una cuerda.
const PLUCK = -760

const approach = (from, to, speed, seconds) => from + (to - from) * (1 - Math.exp(-seconds * speed))
/** Se estira cada vez más duro, sin pasar de `limit`. */
const rubber = (value, limit) => limit * Math.tanh(value / limit)

/**
 * Conecta el scroll con las ramas de Trayectoria y deja agarrar los commits. Escribe directo
 * en los elementos; React sólo se entera de qué etapa está al frente.
 *
 * `refs`: track (la sección alta), stage (la pantalla fija), title, small, years (el número de
 * años, al lado del título chico), intro, chrome,
 * world (lo que se corre de costado), ink (la ventana que descubre los trazos hasta donde se dibujó) y
 * las listas panels, glows y tips.
 */
export function useGitJourney({ refs, graph, stages, desktop, locale }) {
  const [current, setCurrent] = useState(0)
  const api = useRef({ goTo: () => {}, attachDust: () => {} })
  const dustRef = useRef(null)
  // Sobreviven a un cambio de tamaño, que rehace el dibujo.
  const memory = useRef({ at: null, gather: 0, front: 0 })

  useLayoutEffect(() => {
    if (!graph) return undefined
    const { track, stage, title, small, world, ink } = refs
    const html = document.documentElement
    const state = memory.current
    const count = stages.length
    const years = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
    const root = world.current
    // Lo que aparece cuando el trazo le pasa por encima, de izquierda a derecha.
    const marks = [...root.querySelectorAll('[data-at]')]
      .map((element) => ({ element, at: Number(element.dataset.at), on: null }))
      .sort((a, b) => a.at - b.at)
    let box = null
    let frame = 0
    let last = 0
    let scrolledAt = 0
    let visible = false

    const measure = () => {
      box = {
        screen: (track.current.offsetHeight - stage.current.offsetHeight) / journeyLength(stages, desktop),
        title: measureTitle(title.current, small.current),
      }
    }

    const paint = (still = false) => {
      const { position, camera, front } = journeyAt(state.at, graph, desktop)
      const intro = clamp01(position + 1)
      paintTitle(refs, box.title, state.gather, intro)
      show(root, clamp01((intro - 0.42) / 0.25))
      root.style.transform = `translate3d(${(-camera).toFixed(1)}px,0,0)`
      // Una ventana que se corre, con el dibujo adentro corrido al revés: descubre las ramas sin
      // volver a pintarlas. Con `clip-path` se repintaba todo en cada cuadro.
      const hiddenPart = (graph.width - front).toFixed(1)
      ink.current.style.transform = `translate3d(${-hiddenPart}px,0,0)`
      ink.current.firstElementChild.style.transform = `translate3d(${hiddenPart}px,0,0)`

      const worked = years.format(graph.yearsAt(front))
      if (refs.years.current.textContent !== worked) refs.years.current.textContent = worked

      graph.lines.forEach((line, i) => {
        const y = front < graph.today - 1 ? heightAt(line, front) : null
        const tip = refs.tips.current[i]
        tip.style.visibility = y === null ? 'hidden' : 'visible'
        if (y !== null) tip.style.transform = `translate3d(${front.toFixed(1)}px,${y.toFixed(1)}px,0)`
      })
      for (const mark of marks) {
        const on = front >= mark.at - 1
        if (on === mark.on) continue
        mark.on = on
        mark.element.toggleAttribute('data-on', on)
      }
      for (let i = 0; i < count; i += 1) {
        const distance = Math.abs(i - position)
        const panel = refs.panels.current[i]
        // Con `opacity` sola: lo que no está al frente lo siguen leyendo los lectores de pantalla.
        panel.style.opacity = clamp01(1.12 - distance * 2.24).toFixed(3)
        panel.style.transform = `translate3d(${((i - position) * 90).toFixed(1)}px,0,0)`
        layerWhile(panel, !still && distance < 0.5)
        show(refs.glows.current[i], clamp01(1 - distance) * clamp01((intro - 0.4) * 2), 'opacity')
      }
      const next = Math.min(count - 1, Math.max(0, Math.round(position)))
      if (next !== state.front) {
        state.front = next
        setCurrent(next)
      }
      dustRef.current?.update(state.gather, intro)
    }

    const tick = (now) => {
      const seconds = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      const { top, bottom } = track.current.getBoundingClientRect()
      const height = window.innerHeight
      const idle = now - scrolledAt > IDLE_MS
      const exact = Math.min(journeyLength(stages, desktop), Math.max(0, -top / box.screen))
      const goal = idle ? settleAt(exact, stages, desktop) : exact
      const gatherGoal = clamp01((height * 0.82 - top) / (height * 0.76))

      if (state.at === null) {
        state.at = goal
        state.gather = gatherGoal
      } else {
        state.at = approach(state.at, goal, idle ? SETTLE : FOLLOW, seconds)
        state.gather = approach(state.gather, gatherGoal, FOLLOW, seconds)
      }
      // Con 0,999 todavía quedaría un puñado de partículas sobre la última letra.
      if (Math.abs(state.gather - gatherGoal) < 0.002) state.gather = gatherGoal
      const still = idle && Math.abs(state.at - goal) < 0.0006 && state.gather === gatherGoal
      if (still) {
        state.at = goal
      }
      paint(still)
      // Mientras ocupa la pantalla, la flecha de volver arriba tapa el texto en el teléfono.
      html.toggleAttribute('data-journey-pinned', state.at > 0.4 && bottom > height * 0.9)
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
      goTo(index) {
        measure()
        const top = track.current.getBoundingClientRect().top + window.scrollY
        scrollToY(Math.round(top + (journeyOffset(index, stages, desktop) + 0.02) * box.screen))
      },
      attachDust(next) {
        dustRef.current = next
        next?.update(state.gather, state.at ? 1 : 0)
        if (visible) next?.start()
      },
    }

    measure()
    state.at ??= 0
    paint()
    if (!state.started) state.at = null
    state.started = true

    const resize = new ResizeObserver(() => {
      measure()
      wake()
    })
    resize.observe(stage.current)
    resize.observe(title.current)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      root.toggleAttribute('data-awake', visible)
      if (visible) {
        window.addEventListener('scroll', onScroll, { passive: true })
        dustRef.current?.start()
        onScroll()
      } else {
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(frame)
        frame = 0
        dustRef.current?.stop()
        html.removeAttribute('data-journey-pinned')
      }
    }, OUT_OF_VIEW)
    observer.observe(track.current)

    // ── Agarrar, estirar y soltar commits ──
    const pulls = new Map()
    let springs = 0
    let held = null

    const draw = (pull) => {
      const x = rubber(pull.x, graph.pull.x)
      const y = rubber(pull.y, graph.pull.y)
      pull.element.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      const d = pulledPath(pull.line, pull.commit, x, y)
      pull.strokes.forEach((stroke) => stroke.setAttribute('d', d))
    }
    const swing = (now) => {
      const seconds = Math.min(0.032, (now - pulls.last) / 1000 || 0.016)
      pulls.last = now
      pulls.forEach((pull, line) => {
        if (pull === held) return
        for (const axis of ['x', 'y']) {
          pull[`v${axis}`] += (-STIFFNESS * pull[axis] - DAMPING * pull[`v${axis}`]) * seconds
          pull[axis] += pull[`v${axis}`] * seconds
        }
        if (Math.abs(pull.x) + Math.abs(pull.y) < 0.3 && Math.abs(pull.vx) + Math.abs(pull.vy) < 6) {
          pull.x = 0
          pull.y = 0
          pulls.delete(line)
        }
        draw(pull)
      })
      const moving = [...pulls.values()].some((pull) => pull !== held)
      springs = moving ? requestAnimationFrame(swing) : 0
    }
    const release = () => {
      if (springs) return
      pulls.last = performance.now()
      springs = requestAnimationFrame(swing)
    }

    const onDown = (event) => {
      const element = event.target.closest?.('[data-commit]')
      if (!element || event.button > 0 || held || !element.closest('[data-live]')) return
      const [i, j, k] = element.dataset.commit.split('-').map(Number)
      const line = graph.items[i].lines[j]
      const commit = line.commits[k]
      const busy = pulls.get(line)
      // De cada rama se estira un commit por vez.
      if (busy && busy.commit !== commit) {
        busy.x = 0
        busy.y = 0
        draw(busy)
      }
      const pull = busy?.commit === commit
        ? busy
        : { element, line, commit, x: 0, y: 0, vx: 0, vy: 0, strokes: root.querySelectorAll(`[data-line="${line.id}"]`) }
      pull.from = { x: event.clientX - pull.x, y: event.clientY - pull.y }
      pull.pointer = event.pointerId
      pull.last = { x: event.clientX, y: event.clientY, at: event.timeStamp }
      pull.vx = 0
      pull.vy = 0
      pull.moved = false
      pulls.set(line, pull)
      held = pull
      element.setPointerCapture(event.pointerId)
      element.toggleAttribute('data-held', true)
    }
    const onMove = (event) => {
      if (!held || event.pointerId !== held.pointer) return
      const seconds = Math.max(0.004, (event.timeStamp - held.last.at) / 1000)
      held.vx = held.vx * 0.5 + ((event.clientX - held.last.x) / seconds) * 0.5
      held.vy = held.vy * 0.5 + ((event.clientY - held.last.y) / seconds) * 0.5
      held.last = { x: event.clientX, y: event.clientY, at: event.timeStamp }
      held.x = event.clientX - held.from.x
      held.y = event.clientY - held.from.y
      if (Math.abs(held.x) + Math.abs(held.y) > 5) held.moved = true
      draw(held)
    }
    const onUp = (event) => {
      if (!held || event.pointerId !== held.pointer) return
      const pull = held
      held = null
      pull.element.removeAttribute('data-held')
      // Suelta desde donde se lo ve, no desde donde quedó el dedo.
      pull.x = rubber(pull.x, graph.pull.x)
      pull.y = rubber(pull.y, graph.pull.y)
      if (event.type === 'pointercancel') {
        pull.vx = 0
        pull.vy = 0
      } else if (!pull.moved) {
        pull.vx = 0
        pull.vy = PLUCK
      } else {
        const fresh = event.timeStamp - pull.last.at < 80
        pull.vx = fresh ? Math.max(-2400, Math.min(2400, pull.vx)) : 0
        pull.vy = fresh ? Math.max(-2400, Math.min(2400, pull.vy)) : 0
      }
      release()
    }
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(springs)
      window.removeEventListener('scroll', onScroll)
      resize.disconnect()
      observer.disconnect()
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
      pulls.forEach((pull) => {
        pull.x = 0
        pull.y = 0
        draw(pull)
      })
      html.removeAttribute('data-journey-pinned')
    }
    // `refs` es siempre el mismo objeto.
  }, [refs, graph, stages, desktop, locale])

  return { current, api }
}
