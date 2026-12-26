/**
 * El fondo vivo de Contacto, en un canvas que cubre la sección: polvo suave, chispas al
 * escribir y las animaciones del envío. Son pocos puntos: no justifica WebGL ni un worker.
 */

const COLORS = ['#dbe8ff', '#a3c8ff', '#7eb0ff', '#5b96ff']
const MAX_SPARKS = 900
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]
const spread = () => Math.random() + Math.random() + Math.random() - 1.5

export function createSky(canvas) {
  const ctx = canvas.getContext('2d')
  let width = 1
  let height = 1
  let frame = 0
  let last = 0
  let dust = []
  let sparks = []
  // Animación en curso: recibe el contexto y los segundos que lleva, y devuelve si sigue.
  let scene = null

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.min(150, Math.round((width * height) / 9000))
    dust = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.6 + Math.random() * 1.2,
      speed: 3 + Math.random() * 9,
      phase: Math.random() * 7,
      color: pick(),
    }))
  }

  const draw = (now) => {
    const seconds = Math.min(0.05, (now - last) / 1000)
    last = now
    ctx.clearRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'
    for (const p of dust) {
      p.y -= p.speed * seconds
      if (p.y < -4) p.y = height + 4
      ctx.globalAlpha = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(now / 1100 + p.phase))
      ctx.fillStyle = p.color
      ctx.fillRect(p.x + Math.sin(now / 2600 + p.phase) * 10, p.y, p.size, p.size)
    }
    sparks = sparks.filter((p) => {
      p.age += seconds
      if (p.age >= p.life) return false
      p.vx *= 1 - 1.6 * seconds
      p.vy = p.vy * (1 - 1.6 * seconds) + p.fall * seconds
      p.x += p.vx * seconds
      p.y += p.vy * seconds
      ctx.globalAlpha = 1 - p.age / p.life
      ctx.fillStyle = p.color
      ctx.fillRect(p.x, p.y, p.size, p.size)
      return true
    })
    ctx.globalAlpha = 1
    if (scene && !scene.draw(ctx, (now - scene.start) / 1000)) scene = null
    ctx.globalCompositeOperation = 'source-over'
  }
  const loop = (now) => {
    draw(now)
    frame = requestAnimationFrame(loop)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)

  return {
    size: () => ({ width, height }),
    /** Chispas en un punto. `power` en px por segundo. */
    burst(x, y, { count = 8, power = 90, fall = 60, life = 0.8 } = {}) {
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i += 1) {
        sparks.push({
          x,
          y,
          vx: spread() * power,
          vy: spread() * power - power * 0.25,
          fall,
          age: 0,
          life: life * (0.5 + Math.random() * 0.7),
          size: 1 + Math.random() * 1.8,
          color: pick(),
        })
      }
    },
    play(drawScene) {
      scene = { draw: drawScene, start: performance.now() }
    },
    start() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    },
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
    destroy() {
      cancelAnimationFrame(frame)
      observer.disconnect()
    },
  }
}

const MAX_POINTS = 5200

/** Los puntos que forman el texto de `nodes` (elementos), en coordenadas de `origin`. */
function textPoints(nodes, origin, { width, height }) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const range = document.createRange()
  for (const element of nodes) {
    const style = getComputedStyle(element)
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText('H')
    const node = element.firstChild
    for (let i = 0; i < (node?.length ?? 0); i += 1) {
      range.setStart(node, i)
      range.setEnd(node, i + 1)
      const r = range.getBoundingClientRect()
      ctx.fillText(node.data[i], r.left - origin.left, r.top - origin.top + (r.height + up - down) / 2)
    }
  }
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  let inked = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] > 127) inked += 1
  const step = Math.max(1.6, Math.sqrt(inked / MAX_POINTS))
  const points = []
  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      if (data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3] > 127) points.push({ x, y })
    }
  }
  return points
}

/**
 * El texto se deshace en partículas y sale volando como un rayo por arriba a la derecha: lo
 * que está más cerca de la salida va primero y arrastra al resto.
 */
export function textStream(nodes, origin, size) {
  const { width, height } = size
  const reach = Math.min(130, width * 0.16)
  const points = textPoints(nodes, origin, size).map(({ x, y }) => ({
    x,
    y,
    delay: 0.15 + (1 - x / width) * 0.55 + (y / height) * 0.2 + Math.random() * 0.3,
    speed: 0.75 + Math.random() * 0.4,
    bend: spread() * reach,
    lift: spread() * reach,
    size: 1.1 + Math.random() * 1.1,
    color: pick(),
  }))
  return (ctx, seconds) => {
    let alive = false
    for (const p of points) {
      const t = Math.max(0, (seconds - p.delay) * p.speed)
      if (t >= 1) continue
      alive = true
      const k = t * t * (1.7 - 0.7 * t)
      const q = 1 - k
      const [a, b, c, d] = [q * q * q, 3 * q * q * k, 3 * q * k * k, k * k * k]
      const x = a * p.x + b * (p.x + reach * 0.6) + c * (width * 0.72 + p.bend) + d * (width * 1.08 + p.bend * 0.5)
      const y = a * p.y + b * (p.y + reach * 0.9) + c * (height * 0.62 + p.lift) - d * (height * 0.12 - p.lift)
      ctx.globalAlpha = 0.95 - k * 0.35
      ctx.fillStyle = p.color
      ctx.fillRect(x, y, p.size, p.size)
    }
    ctx.globalAlpha = 1
    return alive
  }
}
