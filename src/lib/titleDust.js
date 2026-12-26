import { canDrawInWorker } from './heroScene'

/**
 * Dibuja `title` letra por letra en un canvas chico, en el lugar exacto donde está en la
 * página: de ahí salen los puntos. Va por letra (y no el renglón entero) para respetar el
 * interletrado en los navegadores que no lo soportan en canvas.
 */
function rasterize(title, origin) {
  const box = title.getBoundingClientRect()
  const width = Math.ceil(box.width)
  const height = Math.ceil(box.height)
  if (!width || !height) return null
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const style = getComputedStyle(title)
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  ctx.textBaseline = 'alphabetic'
  const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ctx.measureText('H')

  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  let right = 0
  while (walker.nextNode()) {
    const node = walker.currentNode
    // El último renglón lleva el degradado de acento; el rojo le avisa al worker.
    ctx.fillStyle = node.parentElement.dataset.accent === undefined ? '#00f' : '#f00'
    for (let i = 0; i < node.length; i += 1) {
      range.setStart(node, i)
      range.setEnd(node, i + 1)
      const r = range.getBoundingClientRect()
      ctx.fillText(node.data[i], r.left - box.left, r.top - box.top + (r.height + ascent - descent) / 2)
      right = Math.max(right, r.right - box.left)
    }
  }
  return {
    pixels: ctx.getImageData(0, 0, width, height).data.buffer,
    width,
    height,
    // Hasta dónde llega el texto: es el ancho que recorre el armado.
    span: right,
    left: box.left - origin.left,
    top: box.top - origin.top,
    size: Number.parseFloat(style.fontSize),
  }
}

/**
 * Partículas que arman un título gigante, más un polvo suave de fondo. El dibujo corre en un
 * worker (ver `heroScene.js`). Devuelve `null` si el navegador no puede: el título se revela
 * igual, sin partículas.
 *
 * El canvas tiene que ser nuevo: queda cedido al worker.
 */
export function createTitleDust(canvas, title) {
  if (!canDrawInWorker(canvas)) return null
  const worker = new Worker(new URL('./titleDust.worker.js', import.meta.url), { type: 'module' })
  const send = (type, payload, transfer = []) => worker.postMessage({ type, payload }, transfer)
  const offscreen = canvas.transferControlToOffscreen()
  send('init', { canvas: offscreen }, [offscreen])

  let disposed = false
  const layout = () => {
    if (disposed) return
    // Con el título achicado (ya scrolleado) sus medidas no sirven: se mide sin transform.
    const { transform } = title.style
    title.style.transform = 'none'
    const text = rasterize(title, canvas.getBoundingClientRect())
    title.style.transform = transform
    if (!text) return
    send(
      'layout',
      { width: canvas.clientWidth, height: canvas.clientHeight, ratio: window.devicePixelRatio || 1, text },
      [text.pixels]
    )
  }

  let frame = 0
  const schedule = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(layout)
  }
  const observer = new ResizeObserver(schedule)
  // Con la tipografía de reserva los puntos caerían corridos de las letras.
  document.fonts.ready.then(() => {
    if (disposed) return
    observer.observe(canvas)
    observer.observe(title)
  })

  return {
    /** `gather`: 0 disperso, 1 armado. `travel`: avance por la sección, mueve el polvo. */
    update: (gather, travel) => send('progress', { gather, travel }),
    start: () => send('start'),
    stop: () => send('stop'),
    refresh: schedule,
    destroy() {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      worker.terminate()
    },
  }
}
