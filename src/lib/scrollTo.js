/**
 * Único lugar que sabe DÓNDE aterrizar cuando se navega por ancla.
 *
 * El problema que resuelve: apuntar al borde superior de la <section> dejaba un
 * hueco enorme arriba, porque todo el aire vertical vive en el padding de
 * .section-container (py-14 → lg:py-32). Sumado al offset del navbar fijo daban
 * ~200px de vacío antes del título. Acá se descuenta ese padding y se deja solo
 * --nav-gap de aire bajo la barra.
 *
 * Antes la altura del navbar estaba hardcodeada en cuatro lugares con valores
 * distintos (72 en JS, 80 en CSS). Ahora sale de --nav-h en index.css.
 */

import { mountDeferredNow } from './deferredMount'

const CORRECTION_THRESHOLD = 4
// Sin movimiento durante este rato, el scroll nativo se da por terminado. Antes del primer
// movimiento se espera más: recién montadas las secciones, puede tardar en arrancar.
const SETTLE_MS = 300
const START_MS = 1000
const MAX_CORRECTIONS = 2

function readPx(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name)
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value : fallback
}

export function getNavHeight() {
  return readPx('--nav-h', 72)
}

export function getNavGap() {
  return readPx('--nav-gap', 32)
}

function maxScrollTop() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

/**
 * Las secciones con .cv-auto (content-visibility: auto) no se layoutean mientras están
 * lejos del viewport: el navegador usa el alto estimado de contain-intrinsic-size. Medir
 * en ese estado da posiciones falsas. Forzamos el render de todas para medir y lo
 * devolvemos atrás enseguida: el resultado es la posición del documento ya renderizado,
 * que es justo donde vamos a terminar.
 */
function measureRendered(measure) {
  const skipped = document.querySelectorAll('.cv-auto')
  skipped.forEach((el) => {
    el.style.contentVisibility = 'visible'
  })
  try {
    return measure()
  } finally {
    skipped.forEach((el) => {
      el.style.contentVisibility = ''
    })
  }
}

/**
 * Posición de scroll absoluta para dejar el contenido de una sección justo
 * debajo del navbar; si la sección entra entera en la pantalla, la centra.
 *
 * Mide el .section-container y le suma su padding computado en vez de medir su
 * primer hijo: los hijos van envueltos en <Reveal>, que aplica translateY
 * durante la animación de entrada, así que su rect miente. El contenedor no
 * tiene transform.
 */
export function getSectionScrollTop(id) {
  const section = document.getElementById(id)
  if (!section) return null

  // El Hero ocupa el viewport completo y ya trae su propio pt-20: su aterrizaje
  // natural es el tope de la página.
  if (id === 'hero') return 0

  // Secciones a pantalla completa: aterrizan en su borde, sin descontar la barra.
  if (section.dataset.landing === 'top') {
    return measureRendered(() =>
      Math.min(section.getBoundingClientRect().top + window.scrollY, maxScrollTop())
    )
  }

  const container = section.querySelector('.section-container') ?? section

  // El clamp va adentro a propósito: con las secciones sin renderizar el
  // documento "mide" menos y el máximo de scroll recortaría el destino.
  return measureRendered(() => {
    const rect = container.getBoundingClientRect()
    const styles = getComputedStyle(container)
    const paddingTop = Number.parseFloat(styles.paddingTop) || 0
    const paddingBottom = Number.parseFloat(styles.paddingBottom) || 0

    const contentTop = rect.top + window.scrollY + paddingTop
    const contentHeight = rect.height - paddingTop - paddingBottom
    const gap = getNavGap()
    const leftover = window.innerHeight - contentHeight

    // Contacto entra entero en la pantalla: pegarlo debajo de la barra le deja
    // todo el aire arriba y nada abajo. Proyectos y Trayectoria son más altas
    // que el viewport, así que ahí no hay nada que centrar.
    const top =
      leftover >= gap * 2 ? contentTop - leftover / 2 : contentTop - getNavHeight() - gap

    return Math.min(Math.max(0, top), maxScrollTop())
  })
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Lenis recuerda el alto de la página y lo actualiza con retraso, pero recorta el destino
 * contra ese valor. Si las secciones se acaban de montar o de renderizar, sin esto el
 * scroll frena antes de llegar.
 */
function refreshLenisLimit() {
  window.__lenis?.resize()
}

function scrollRaw(top, instant, duration = 0.5) {
  refreshLenisLimit()
  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(top, instant ? { immediate: true } : { duration })
  } else {
    window.scrollTo({ top, behavior: instant ? 'auto' : 'smooth' })
  }
}

/** Lleva la página a una altura puntual, con el scroll que corresponda al dispositivo. */
export function scrollToY(top, { instant = false } = {}) {
  scrollRaw(top, instant || prefersReducedMotion(), 0.9)
}

/**
 * Segunda pasada al terminar el scroll: las secciones con .cv-auto (content-visibility)
 * tienen un alto estimado mientras están fuera de pantalla, así que la medición inicial puede quedar corrida. Se salta si el usuario
 * tomó el control del scroll en el medio, para no arrancarle la página.
 */
function correctAfterSettle(id, wasInterrupted) {
  if (wasInterrupted()) return false
  const target = getSectionScrollTop(id)
  if (target == null) return false
  if (Math.abs(target - window.scrollY) <= CORRECTION_THRESHOLD) return false
  scrollRaw(target, prefersReducedMotion())
  return true
}

/**
 * Llama a `onSettle` cuando el scroll nativo se detiene. El respaldo para navegadores sin
 * `scrollend` mira si la página dejó de moverse y no un plazo fijo: con un plazo, un
 * recorrido largo (de Contacto al inicio) lo superaba y la corrección relanzaba el scroll a
 * mitad de camino. Se veía como un tirón.
 */
function whenScrollSettles(onSettle, firstWait) {
  const finish = () => {
    window.removeEventListener('scrollend', finish)
    window.removeEventListener('scroll', onScroll)
    window.clearTimeout(timer)
    onSettle()
  }
  let timer = window.setTimeout(finish, firstWait)
  const onScroll = () => {
    window.clearTimeout(timer)
    timer = window.setTimeout(finish, SETTLE_MS)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('scrollend', finish)
}

export function scrollToSection(id) {
  // Las secciones de abajo se montan diferidas: si alguien navega antes, hay que tenerlas
  // todas en el DOM para que el destino exista y se mida bien.
  if (id !== 'hero') mountDeferredNow()
  refreshLenisLimit()

  const target = getSectionScrollTop(id)
  if (target == null) return

  let interrupted = false
  const wasInterrupted = () => interrupted
  const interrupt = () => {
    interrupted = true
  }

  const stopWatching = () => {
    window.removeEventListener('wheel', interrupt)
    window.removeEventListener('touchstart', interrupt)
    window.removeEventListener('keydown', interrupt)
  }

  window.addEventListener('wheel', interrupt, { passive: true, once: true })
  window.addEventListener('touchstart', interrupt, { passive: true, once: true })
  window.addEventListener('keydown', interrupt, { once: true })

  const instant = prefersReducedMotion()
  const lenis = window.__lenis

  if (lenis) {
    lenis.scrollTo(target, {
      immediate: instant,
      onComplete: () => {
        stopWatching()
        correctAfterSettle(id, wasInterrupted)
      },
    })
    // Red de seguridad: si el usuario corta la animación, onComplete no dispara
    // y los listeners quedarían colgados.
    window.setTimeout(stopWatching, 2000)
    return
  }

  window.scrollTo({ top: target, behavior: instant ? 'auto' : 'smooth' })

  // La corrección también se verifica: si el alto real de una sección se conoce recién al
  // llegar, la primera puede quedar corta.
  const settle = (corrections) =>
    whenScrollSettles(
      () => {
        if (corrections < MAX_CORRECTIONS && correctAfterSettle(id, wasInterrupted)) {
          settle(corrections + 1)
        } else {
          stopWatching()
        }
      },
      instant ? 60 : START_MS
    )
  settle(0)
}
