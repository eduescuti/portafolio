/**
 * Movimiento del mazo de Proyectos según el scroll. Todo sale de un solo número, `position`:
 * -1 es el título a pantalla completa, 0 el primer proyecto, 1 el segundo, y así.
 */

// Cuánto se scrollea en cada tramo, en alturas de pantalla.
const INTRO = 0.95
const STEP = { desktop: 0.55, mobile: 0.62 }
const HOLD = 0.4

// Parte de cada tramo, a cada lado de un proyecto, en la que la carta queda quieta.
const DWELL = 0.2

export const clamp01 = (value) => Math.min(1, Math.max(0, value))
export const smooth = (value) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}

/** Alturas de pantalla que hay que scrollear en total para pasar `count` proyectos. */
export const deckLength = (count, desktop) =>
  INTRO + (count - 1) * (desktop ? STEP.desktop : STEP.mobile) + HOLD

/** Dónde empieza cada proyecto, en alturas de pantalla desde el principio de la sección. */
export const offsetOf = (index, desktop) =>
  index < 0 ? 0 : INTRO + index * (desktop ? STEP.desktop : STEP.mobile)

/** De lo scrolleado (en alturas de pantalla) a `position`, frenando en cada proyecto. */
export function positionAt(scrolled, count, desktop) {
  if (scrolled < INTRO) return smooth((scrolled / INTRO - 0.04) / 0.84) - 1
  const raw = Math.min(count - 1, (scrolled - INTRO) / (desktop ? STEP.desktop : STEP.mobile))
  const index = Math.floor(raw)
  return index + smooth((raw - index - DWELL) / (1 - DWELL * 2))
}

// Cuántas cartas asoman detrás de la de adelante.
const VISIBLE_BEHIND = 3

/**
 * Pose de la carta `index`. `box`: ancho y alto de la carta, distancia para salir por
 * arriba (`exit`) y para esperar abajo durante el título (`enter`). `flat` (0 a 1) endereza
 * la de adelante. Devuelve `null` si no se ve.
 */
export function cardPose(index, position, box, flat) {
  // Antes del primer proyecto el mazo entero espera abajo.
  const waiting = clamp01(-position)
  const depth = index - Math.max(0, position)
  const behind = Math.max(0, depth)
  const away = clamp01(-depth)
  if (behind > VISIBLE_BEHIND + 0.6 || away >= 1) return null

  const { width, height, exit, enter, lean } = box
  const front = clamp01(1 - behind) * (1 - away)
  const rest = 1 - flat * front
  // Sale despacio y acelera: se lee como que la agarran y la tiran.
  const fly = away * away * (1.6 - 0.6 * away)

  const x = behind * width * 0.012 + fly * width * 0.24 - waiting * behind * width * 0.1
  const y = -behind * height * (0.1 - waiting * 0.085) - fly * exit + waiting * enter
  const z = -behind * width * 0.19 + fly * width * 0.3
  const rx = 5 * lean * rest - fly * 34 + waiting * 27
  const ry = -9 * lean * rest - fly * 12 + waiting * 6
  const rz = behind * 1.5 + fly * 17 + waiting * (4 - behind * 5)

  return {
    transform: `perspective(1700px) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`,
    opacity: clamp01(VISIBLE_BEHIND + 0.6 - behind) * clamp01((1 - away) * 5),
    // Oscurece las de atrás. Con una capa encima y no con `filter`, que cuesta mucho más.
    shade: Math.min(0.66, behind * 0.36),
  }
}
