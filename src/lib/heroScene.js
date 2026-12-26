/**
 * La mitad de la escena 3D del Hero que vive en la página: mide dónde están el texto y la
 * foto, y escucha el cursor y el scroll. El movimiento y el dibujo corren en un worker,
 * porque la primera comunicación con la placa de video espera unos 300ms y acá se veía como
 * un tirón en plena apertura.
 */

/** Rectángulos de lo que hay que dejar leer: cada línea de texto y cada botón. */
function readableRects(content, anchor, origin) {
  const rects = []
  const push = (r) => {
    if (r.width > 1 && r.height > 1) {
      rects.push([r.left - origin.left, r.top - origin.top, r.right - origin.left, r.bottom - origin.top])
    }
  }
  const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  while (walker.nextNode()) {
    if (anchor.contains(walker.currentNode)) continue
    range.selectNodeContents(walker.currentNode)
    ;[...range.getClientRects()].forEach(push)
  }
  content.querySelectorAll('a').forEach((el) => {
    if (!anchor.contains(el)) push(el.getBoundingClientRect())
  })
  return rects
}

export const canDrawInWorker = (canvas) =>
  Boolean(canvas.transferControlToOffscreen && window.OffscreenCanvas)

/**
 * Conecta `worker` con la página. El `canvas` tiene que ser nuevo: queda cedido al worker.
 *
 * - `content` / `anchor`: el bloque del Hero y la foto, para que la escena
 *   sepa dónde no competir con las letras.
 * - `settled`: arranca con todo ya aparecido, sin la entrada.
 * - `onReady`: el primer cuadro ya se ve, o el equipo no puede dibujarlo.
 * - `animate: false` dibuja un solo cuadro quieto (movimiento reducido).
 */
export function connectScene(canvas, worker, { content, anchor, animate, settled = false, onReady }) {
  // El worker avisa una sola vez: al dibujar el primer cuadro, o si no puede dibujar.
  worker.onmessage = onReady
  worker.onerror = onReady
  const send = (type, payload, transfer) => worker.postMessage({ type, payload }, transfer)
  const offscreen = canvas.transferControlToOffscreen()
  send('init', { canvas: offscreen, animate, settled }, [offscreen])

  const sendScroll = () => send('scroll', canvas.getBoundingClientRect().top)
  const sendLayout = () => {
    const origin = canvas.getBoundingClientRect()
    const box = anchor.getBoundingClientRect()
    send('layout', {
      width: canvas.clientWidth || 1,
      height: canvas.clientHeight || 1,
      ratio: window.devicePixelRatio || 1,
      wide: window.innerWidth >= 1024,
      photo: {
        left: box.left - origin.left,
        top: box.top - origin.top,
        width: box.width,
        height: box.height,
      },
      texts: readableRects(content, anchor, origin),
    })
  }

  const onPointerMove = (event) => send('pointer', { x: event.clientX, y: event.clientY, active: true })
  const onPointerDown = (event) =>
    send('pointer', { x: event.clientX, y: event.clientY, active: true, press: true })
  const release = () => send('pointer', { active: false })
  // Con el dedo no hay "salir": al levantarlo (o al empezar a scrollear) se suelta.
  const onPointerEnd = (event) => {
    if (event.pointerType !== 'mouse') release()
  }
  const listeners = [
    [window, 'pointermove', onPointerMove],
    [window, 'pointerdown', onPointerDown],
    [window, 'pointerup', onPointerEnd],
    [window, 'pointercancel', onPointerEnd],
    [window, 'scroll', sendScroll],
    [document.documentElement, 'pointerleave', release],
  ]
  let listening = false
  const listen = (on) => {
    if (on === listening) return
    listening = on
    const method = on ? 'addEventListener' : 'removeEventListener'
    listeners.forEach(([target, type, fn]) => target[method](type, fn, { passive: true }))
  }

  sendScroll()
  // Mira también el contenido: al cambiar de idioma el texto ocupa otro lugar. Al empezar a
  // observar avisa una vez, y esa es la primera medición.
  const observer = new ResizeObserver(sendLayout)
  ;[canvas, content, anchor].forEach((element) => observer.observe(element))

  return {
    start() {
      listen(animate)
      sendScroll()
      send('start')
    },
    stop() {
      listen(false)
      send('stop')
    },
    destroy() {
      listen(false)
      observer.disconnect()
      worker.terminate()
    },
  }
}
