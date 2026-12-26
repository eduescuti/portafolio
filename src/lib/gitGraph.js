import { clamp01, smooth } from './deckMotion'

/**
 * Trayectoria como un repositorio. Este archivo es sólo geometría: a partir del tamaño de la
 * pantalla ubica las ramas, los commits (tecnologías) y las fechas en un "mundo" ancho, y
 * dice qué parte se ve según lo scrolleado. Todo en px, con el origen arriba a la izquierda.
 */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const lerp = (from, to, t) => from + (to - from) * t

/** Curva en S entre dos alturas: sale y llega horizontal. */
const bend = (x0, y0, x1, y1) => ({ x0, y0, x1, y1 })

function toPath(pieces) {
  const n = (value) => value.toFixed(1)
  let d = `M${n(pieces[0].x0)},${n(pieces[0].y0)}`
  for (const { x0, y0, x1, y1 } of pieces) {
    const mid = (x0 + x1) / 2
    d += y0 === y1 ? `H${n(x1)}` : `C${n(mid)},${n(y0)} ${n(mid)},${n(y1)} ${n(x1)},${n(y1)}`
  }
  return d
}

/** Altura de una línea en `x`, o `null` si ahí no pasa. */
export function heightAt(line, x) {
  const piece = line.pieces.find(({ x0, x1 }) => x >= x0 && x <= x1)
  if (!piece) return null
  // Con los dos controles en el medio, x crece siempre con t: se busca por mitades.
  let low = 0
  let high = 1
  const goal = (x - piece.x0) / (piece.x1 - piece.x0 || 1)
  for (let i = 0; i < 12; i += 1) {
    const t = (low + high) / 2
    if (1.5 * t * (1 - t) + t * t * t < goal) low = t
    else high = t
  }
  return lerp(piece.y0, piece.y1, smooth(low))
}

/**
 * La rama con uno de sus commits corrido (`dx`, `dy`): la línea lo sigue como una soga
 * atada a los commits vecinos.
 */
export function pulledPath(line, commit, dx, dy) {
  const flat = line.pieces[line.flat]
  const left = Math.max(flat.x0, commit.x - line.reach)
  const right = Math.min(flat.x1, commit.x + line.reach)
  const x = commit.x + dx
  const y = commit.y + dy
  return toPath([
    ...line.pieces.slice(0, line.flat),
    { ...flat, x1: left },
    bend(left, commit.y, x, y),
    bend(x, y, right, commit.y),
    { ...flat, x0: right },
    ...line.pieces.slice(line.flat + 1),
  ])
}

const dates = (stage, t) => t(stage.period).split(' — ')
/** `2025-04` como número de años, para medir distancias en el tiempo. */
const toYears = (month) => Number(month.slice(0, 4)) + (Number(month.slice(5, 7)) - 1) / 12

/**
 * `experience.years`: los años de trabajo que marca la línea cuando llega a hoy.
 */
export function buildGraph(stages, { width, height, t, experience }) {
  const wide = width >= 1024
  const u = wide ? clamp(Math.min(width / 1440, height / 900), 0.7, 1.45) : 1
  // Lo que se lee va debajo del dibujo: en el teléfono necesita un alto fijo.
  const mainY = Math.round(wide ? height * 0.66 : height - clamp(height * 0.385, 264, 310))
  const lanes = Math.max(...stages.map((stage) => stage.branches.length))
  // En el teléfono, el título y los años quedan arriba; en uno bajo van en un solo renglón.
  const ceiling = wide ? 0.19 * height : height < 620 ? 84 : 104
  // Arriba de todas las ramas queda un renglón para la etapa que sigue en curso.
  const lift = 0.66
  const room = (mainY - ceiling) / (lanes + lift)
  const gap = Math.min(room, wide ? 98 * u : clamp(room * 0.96, 60, width < 600 ? 116 : 134))
  // En el teléfono la letra crece con el ancho, y sólo si las ramas tienen aire.
  const name = wide ? Math.max(11, 12.5 * u) : 9.5 * clamp(Math.min(width / 360, gap / 70), 1, 1.4)
  // Aire a los costados de una etapa: que entre media fecha.
  const pad = wide ? 70 * u : name * 3.6 + 7
  const curve = wide ? 150 * u : 56
  const fan = wide ? 12 * u : 5
  // En el teléfono, las etapas de tres commits entran justo en el ancho.
  const step = wide
    ? clamp(width * 0.104, 104, 190 * u)
    : clamp((width - 2 * (pad + curve) - 3 * fan) / 2.9, 53, 120)
  const dot = wide
    ? Math.min(48 * u, gap * 0.56)
    : Math.min(38 * clamp(gap / 74, 1, 1.4), gap * 0.56, step * 0.7)
  const parallelY = mainY - gap * (lanes + lift)
  // Lo que ocupa una fecha: dos seguidas no se pueden tocar.
  const date = name * 7.4
  // En el teléfono bajo no entran los rótulos entre una rama y otra.
  const tight = gap - dot < name * 3.1

  let x = 0
  const placed = stages.map((stage, i) => {
    const last = i === stages.length - 1
    const start = x
    const flatFrom = start + curve
    const longest = Math.max(...stage.branches.map((branch) => branch.tech.length))
    const flatTo = flatFrom + fan * (stage.branches.length - 1) + step * (longest - 1 + 0.9)
    const merge = flatTo + curve
    // La próxima arranca después, salvo que se haya superpuesto en el tiempo.
    const next = stages[i + 1]
    const overlaps = next && stage.to > next.from
    x = overlaps ? merge - (wide ? Math.max(105 * u, date) : date + 4) : merge + (wide ? Math.max(118 * u, date) : date + 10)
    return { stage, last, start, flatFrom, flatTo, merge }
  })
  const end = placed[placed.length - 1]
  // "Hoy": donde terminan todas las ramas abiertas.
  const today = end.flatTo + (wide ? 70 * u : 34)

  const items = placed.map(({ stage, last, start, flatFrom, flatTo, merge }, i) => {
    const color = stage.color
    const lines = stage.branches.map((branch, j) => {
      const y = mainY - (j + 1) * gap
      const from = flatFrom + j * fan
      const pieces = [bend(start, mainY, from, y)]
      if (last) pieces.push(bend(from, y, today, y))
      else {
        const land = stage.to ? mainY : parallelY
        pieces.push(bend(from, y, flatTo, y), bend(flatTo, y, merge, land))
      }
      const line = {
        id: `${stage.id}-${j}`,
        pieces,
        flat: 1,
        reach: step * 0.86,
        color: `color-mix(in srgb, ${color} ${100 - j * 13}%, #fff)`,
        commits: branch.tech.map((tech, k) => ({ tech, x: from + step * (0.45 + k), y })),
      }
      line.d = toPath(pieces)
      line.label = last
        ? { x: today + 16 * u, y: y - name * 0.5, on: today }
        : tight
          ? null
          : { x: line.commits[0].x - dot / 2, y: y - dot / 2 - name * 1.45, on: line.commits[0].x }
      line.name = t(branch.name)
      return line
    })
    const [from, to] = dates(stage, t)
    const marks = [{ x: start, label: from }]
    if (stage.to) marks.push({ x: merge, label: to })
    let parallel = null
    if (!stage.to && !last) {
      const pieces = [bend(merge, parallelY, today, parallelY)]
      parallel = {
        id: `${stage.id}-parallel`,
        pieces,
        d: toPath(pieces),
        color,
        name: t(stage.parallel),
        // El nombre va en la punta y sobre la línea, al pasar por cada etapa siguiente.
        labels: [
          { x: today + 16 * u, y: parallelY - name * 0.5, on: today },
          ...placed
            .slice(i + 1, -1)
            .map((later) => ({ x: later.flatFrom, y: parallelY - name * 1.9, on: later.flatFrom })),
        ],
      }
    }

    // La cámara: centra la etapa si entra entera; si no, la recorre de punta a punta.
    const right = last ? today + (wide ? 150 * u : 16 + name * 9.4) : merge
    const fits = right - start <= width - pad * 2
    const centered = (start + right - width) / 2
    const camera = fits ? [centered, centered] : [start - pad, right + pad - width]
    // Hasta dónde se dibujó al llegar a la etapa y al irse.
    const drawn = last ? today : merge + (wide ? 40 * u : 16)
    const reached = Math.min(drawn, camera[0] + width * 0.9)
    return { stage, lines, marks, parallel, camera, front: [reached, drawn] }
  })

  const trunk = { id: 'main', pieces: [bend(-width, mainY, today, mainY)], color: '#e8f1ff' }
  trunk.d = toPath(trunk.pieces)

  // Qué fecha es cada punto de la línea principal, para que los años crezcan con el trazo:
  // de cero, donde empieza el primer trabajo, al total en "Hoy".
  const now = new Date().getFullYear() + new Date().getMonth() / 12
  const hired = toYears(stages.find((stage) => stage.work).from)
  const calendar = placed
    .flatMap(({ stage, start, merge }) => [
      [start, toYears(stage.from)],
      ...(stage.to ? [[merge, toYears(stage.to)]] : []),
    ])
    .sort((a, b) => a[0] - b[0])
  calendar.push([today, now])
  const yearsAt = (front) => {
    const i = calendar.findIndex(([at]) => at >= front)
    if (i <= 0) return i ? experience.years : 0
    const [[x0, from], [x1, to]] = [calendar[i - 1], calendar[i]]
    const date = lerp(from, to, (front - x0) / (x1 - x0))
    return clamp((date - hired) / (now - hired), 0, 1) * experience.years
  }

  return {
    wide,
    width: today + width,
    height,
    mainY,
    today,
    yearsAt,
    dot,
    name,
    stroke: wide ? 5 * Math.max(0.8, u) : 3.5,
    node: wide ? 24 * Math.max(0.8, u) : name * 1.58,
    pull: { x: step * 0.55, y: gap * 0.95 },
    textTop: mainY + (wide ? 76 * Math.max(0.85, u) : 30 + name * 2.1),
    trunk,
    items,
    lines: [trunk, ...items.flatMap((item) => [...item.lines, item.parallel].filter(Boolean))],
  }
}

// ── Lo que pasa al scrollear, en alturas de pantalla ──

const INTRO = 0.95
/** Cuánto dura quieta cada etapa (`holds`), y el viaje de una a la siguiente. */
function script(stages, desktop) {
  const holds = stages.map((stage, i) => {
    if (i === stages.length - 1) return desktop ? 0.5 : 0.95
    if (desktop) return 0.34
    // En el teléfono, las ramas largas se recorren de costado.
    return stage.branches.some((branch) => branch.tech.length > 3) ? 0.85 : 0.42
  })
  return { holds, travel: desktop ? 0.62 : 0.66 }
}
const sum = (values) => values.reduce((a, b) => a + b, 0)

export function journeyLength(stages, desktop) {
  const { holds, travel } = script(stages, desktop)
  return INTRO + sum(holds) + travel * (stages.length - 1)
}

/** Dónde empieza la etapa `index`. */
export function journeyOffset(index, stages, desktop) {
  const { holds, travel } = script(stages, desktop)
  return INTRO + sum(holds.slice(0, index)) + travel * index
}

/**
 * Estado del dibujo con `at` alturas scrolleadas. `position`: -1 es el título, 0 la primera
 * etapa. `camera`: corrimiento del mundo. `front`: hasta qué x está dibujado.
 */
export function journeyAt(at, graph, desktop) {
  const { items } = graph
  const { holds, travel } = script(items.map((item) => item.stage), desktop)
  if (at < INTRO) {
    const k = Math.max(0, at / INTRO)
    const { camera, front } = items[0]
    return {
      position: smooth((k - 0.04) / 0.84) - 1,
      camera: camera[0],
      front: lerp(camera[0] - 40, front[0], smooth((k - 0.45) / 0.55)),
    }
  }
  let rest = at - INTRO
  for (let i = 0; i < items.length; i += 1) {
    const { camera, front } = items[i]
    const hold = holds[i]
    if (rest <= hold || i === items.length - 1) {
      const k = clamp01(rest / (hold * 0.86))
      return { position: i, camera: lerp(camera[0], camera[1], k), front: lerp(front[0], front[1], clamp01(k * 1.15)) }
    }
    rest -= hold
    if (rest < travel) {
      const k = smooth(rest / travel)
      const next = items[i + 1]
      return {
        position: i + k,
        camera: lerp(camera[1], next.camera[0], k),
        front: lerp(front[1], next.front[0], k),
      }
    }
    rest -= travel
  }
  return null
}

/** A dónde se acomoda si se deja de scrollear en `at`: nunca a mitad de camino. */
export function settleAt(at, stages, desktop) {
  if (at < INTRO) return at < INTRO * 0.5 ? 0 : INTRO
  const { holds, travel } = script(stages, desktop)
  for (let i = 0; i < stages.length - 1; i += 1) {
    const leaves = journeyOffset(i, stages, desktop) + holds[i]
    if (at <= leaves) return at
    if (at < leaves + travel) return at < leaves + travel / 2 ? leaves : leaves + travel
  }
  return at
}
