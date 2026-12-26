import { clamp01, smooth } from './deckMotion'
import { revealMask } from './dustSpread'

// Lo último que se escribió en cada elemento: son varias decenas por cuadro y casi ninguno cambia.
const shown = new WeakMap()

/**
 * Pone la opacidad y esconde del todo lo que no se ve. Devuelve si se ve.
 *
 * `layer`: lo que va a cambiar cuadro a cuadro ('opacity', 'transform, opacity'). Con eso el
 * navegador le da capa propia y sólo la mueve; sin capa, cada cambio repinta todo lo que hay
 * debajo, y en un teléfono eso es lo que traba. Dura mientras se ve: cada capa ocupa memoria.
 */
export const show = (element, opacity, layer) => {
  const visible = opacity > 0.004
  const value = opacity.toFixed(3)
  if (shown.get(element) !== value) {
    shown.set(element, value)
    element.style.opacity = value
    element.style.visibility = visible ? 'visible' : 'hidden'
    if (layer) element.style.willChange = visible ? layer : ''
  }
  return visible
}

/**
 * Capa propia para un texto mientras se mueve, y sin ella al quedarse quieto: con capa el
 * navegador no lo alinea a los píxeles de la pantalla y se ve menos nítido.
 */
export const layerWhile = (element, moving) => {
  const layer = moving ? 'transform, opacity' : ''
  if (element.style.willChange !== layer) element.style.willChange = layer
}

const masks = new WeakMap()

/**
 * Medidas del título gigante de una sección fija y de su versión chica, a donde va a parar.
 * Se toman sin el `transform`, que está puesto en cuanto se scrollea.
 */
export function measureTitle(title, small) {
  const { transform } = title.style
  title.style.transform = 'none'
  const big = title.getBoundingClientRect()
  const little = small.getBoundingClientRect()
  title.style.transform = transform
  const size = (element) => Number.parseFloat(getComputedStyle(element).fontSize)
  return {
    span: big.width,
    x: little.left - big.left,
    y: little.top - big.top,
    scale: size(small) / size(title),
  }
}

/**
 * El título se arma con partículas (`gather`, 0 a 1) y después se achica (`intro`, 0 a 1)
 * hasta reemplazarse por el chico. Junto con él se va la bajada y aparecen los controles.
 */
export function paintTitle(refs, box, gather, intro) {
  const title = refs.title.current
  const shrink = smooth(intro / 0.72)
  title.style.transform = `translate3d(${(box.x * shrink).toFixed(1)}px,${(box.y * shrink).toFixed(1)}px,0) scale(${(1 + (box.scale - 1) * shrink).toFixed(4)})`
  const mask = revealMask(gather, box.span)
  if (masks.get(title) !== mask) {
    masks.set(title, mask)
    title.style.maskImage = mask
    title.style.webkitMaskImage = mask
  }
  show(title, 1 - smooth((shrink - 0.8) / 0.2), 'transform, opacity')
  show(refs.small.current, smooth((shrink - 0.84) / 0.16))
  show(refs.intro.current, smooth(gather * 1.6 - 0.5) * clamp01(1 - intro * 3), 'opacity')
  show(refs.chrome.current, smooth((intro - 0.7) / 0.3))
}
