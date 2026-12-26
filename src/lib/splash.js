import { useEffect, useSyncExternalStore } from 'react'
import { mountDeferredNow } from './deferredMount'

/**
 * Pantalla de carga. El dibujo está en `index.html`, para que se vea antes de que llegue el
 * JS; acá se decide cuándo abrirla: con la tipografía, la foto y el mar de partículas listos.
 */

// Desde que empezó a cargar la página: menos que esto y sería un parpadeo.
const MIN_MS = 1200
// Desde que arrancó la app: si algo tarda más, se abre igual y termina de llegar a la vista.
const MAX_WAIT_MS = 2500
// Lo que tarda la ola en terminar de llenar las letras, y la pantalla en irse (ver el CSS).
const FILL_MS = 260
const LEAVE_MS = 700

const element = typeof document === 'undefined' ? null : document.getElementById('splash')
const listeners = new Set()
let open = !element
let started = false
let sceneReady
const scene = new Promise((resolve) => {
  sceneReady = resolve
})

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** El mar ya se ve, o no se va a poder dibujar: en los dos casos no hay más que esperar. */
export const markSceneReady = () => sceneReady()

/** `true` si la página arrancó tapada por la pantalla de carga. */
export const hasSplash = Boolean(element)

async function fontsReady() {
  const link = document.getElementById('fonts')
  if (link && !link.sheet) {
    await new Promise((resolve) => {
      link.addEventListener('load', resolve, { once: true })
      link.addEventListener('error', resolve, { once: true })
    })
  }
  await document.fonts.ready
}

const photoReady = () => document.querySelector('#hero img')?.decode().catch(() => {})

async function run() {
  // Con la pantalla puesta no se scrollea: se abriría en cualquier lado.
  const block = (event) => {
    event.preventDefault()
    event.stopPropagation()
  }
  element.addEventListener('wheel', block, { passive: false })
  element.addEventListener('touchmove', block, { passive: false })

  await Promise.race([Promise.all([scene, fontsReady(), photoReady()]), sleep(MAX_WAIT_MS)])
  // Las secciones de abajo se arman acá, tapadas, y no mientras entra el Inicio.
  mountDeferredNow()
  await sleep(Math.max(0, MIN_MS - FILL_MS - performance.now()))
  element.dataset.state = 'full'
  await sleep(FILL_MS)
  element.dataset.state = 'open'
  open = true
  listeners.forEach((listener) => listener())
  await sleep(LEAVE_MS)
  element.remove()
}

/** Arranca la cuenta. Va en el componente raíz, una sola vez. */
export function useSplash() {
  useEffect(() => {
    if (started || !element) return
    started = true
    run()
  }, [])
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** `true` desde que la pantalla de carga empieza a irse. Las entradas esperan esto. */
export const useSplashOpen = () => useSyncExternalStore(subscribe, () => open)
