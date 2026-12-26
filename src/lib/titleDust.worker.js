import { SPREAD } from './dustSpread'

const MAX_POINTS = 26000
const DUST = 170
const MAX_RATIO = 1.5

// Un punto por muestra del texto. `home` es su lugar en la letra; lejos del frente flota
// disperso hacia la derecha y a medida que el frente lo alcanza vuelve a casa.
const TITLE_VS = `#version 300 es
layout(location=0) in vec4 a; // x, y, posición a lo ancho (0 a 1), acento
layout(location=1) in vec4 r;
uniform vec2 view; uniform float time, front, size, ratio;
out vec4 tint;
void main() {
  float t = clamp((front - a.z + (r.w - .5) * .12) / ${SPREAD.toFixed(2)}, 0., 1.);
  float away = (1. - t) * (1. - t);
  vec2 drift = vec2(.35 + r.x * 1.25, (r.y * 1.6 - .55) * .8) * size * away;
  vec2 float_ = vec2(sin(time * (.5 + r.z) + r.x * 40.), cos(time * (.4 + r.x) + r.y * 40.)) * size * .05 * (1. - t);
  vec2 p = a.xy + drift + float_ + (r.zw - .5) * size * .16 * (1. - t);
  gl_Position = vec4(p.x / view.x * 2. - 1., 1. - p.y / view.y * 2., 0., 1.);
  float spark = step(.985, r.z);
  gl_PointSize = (1.8 + r.y * 1.6 + spark * 2.4) * ratio;
  vec3 accent = mix(vec3(.36, .59, 1.), vec3(.64, .78, 1.), a.z);
  float alpha = smoothstep(0., .3, t) * (1. - smoothstep(.86, 1., t)) * (.6 + r.x * .4);
  tint = vec4(mix(vec3(1.), accent, a.w), alpha);
}`

const DUST_VS = `#version 300 es
layout(location=1) in vec4 r;
uniform vec2 view; uniform float time, travel, ratio;
out vec4 tint;
void main() {
  float depth = .25 + r.z * .75;
  vec2 p = vec2(r.x + sin(time * .05 + r.w * 30.) * .01, fract(r.y - time * .004 * depth - travel * .09 * depth));
  gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.);
  gl_PointSize = (1.2 + depth * 2.) * ratio;
  float twinkle = .65 + .35 * sin(time * (.4 + r.w) + r.w * 60.);
  float edge = smoothstep(0., .08, p.y) * smoothstep(1., .92, p.y);
  tint = vec4(mix(vec3(.43, .64, 1.), vec3(.66, .55, .98), step(.7, r.w)), depth * depth * .5 * twinkle * edge);
}`

const FS = `#version 300 es
precision mediump float;
in vec4 tint; out vec4 color;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  float a = tint.a * smoothstep(1., .35, d);
  color = vec4(tint.rgb * a, a * .6);
}`

let gl
let canvas
let title
let dust
let running = false
let gather = 0
let travel = 0
let frame = 0

function program(vs) {
  const p = gl.createProgram()
  ;[[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, FS]].forEach(([type, source]) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(p, shader)
  })
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
  const uniforms = {}
  const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
  for (let i = 0; i < count; i += 1) {
    const { name } = gl.getActiveUniform(p, i)
    uniforms[name] = gl.getUniformLocation(p, name)
  }
  return { p, uniforms, vao: gl.createVertexArray(), count: 0, size: 0 }
}

function fill(scene, attributes, count) {
  gl.bindVertexArray(scene.vao)
  scene.buffers?.forEach((b) => gl.deleteBuffer(b))
  scene.buffers = attributes.map(([location, data]) => {
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0)
    return buffer
  })
  scene.count = count
}

const randoms = (count) => Float32Array.from({ length: count * 4 }, Math.random)

function init({ canvas: surface }) {
  canvas = surface
  gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false })
  if (!gl) return
  title = program(TITLE_VS)
  dust = program(DUST_VS)
  fill(dust, [[1, randoms(DUST)]], DUST)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
}

let view = { width: 1, height: 1, ratio: 1 }

function layout({ width, height, ratio, text }) {
  if (!gl) return
  view = { width, height, ratio: Math.min(ratio, MAX_RATIO) }
  canvas.width = Math.round(width * view.ratio)
  canvas.height = Math.round(height * view.ratio)
  gl.viewport(0, 0, canvas.width, canvas.height)

  const pixels = new Uint8ClampedArray(text.pixels)
  let inked = 0
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 127) inked += 1
  // Un punto cada `step` píxeles pintados, sin pasarse del máximo.
  const step = Math.max(1.4, Math.sqrt(inked / MAX_POINTS))
  const points = []
  for (let y = 0; y < text.height; y += step) {
    for (let x = 0; x < text.width; x += step) {
      const o = (Math.floor(y) * text.width + Math.floor(x)) * 4
      if (pixels[o + 3] > 127) points.push(text.left + x, text.top + y, x / text.span, pixels[o] > 127 ? 1 : 0)
    }
  }
  const count = points.length / 4
  title.size = text.size
  fill(title, [[0, new Float32Array(points)], [1, randoms(count)]], count)
  if (running) draw()
}

function paint(scene, time) {
  const { uniforms: u } = scene
  gl.useProgram(scene.p)
  gl.bindVertexArray(scene.vao)
  gl.uniform2f(u.view, view.width, view.height)
  gl.uniform1f(u.time, time)
  gl.uniform1f(u.ratio, view.ratio)
  gl.uniform1f(u.front, gather * (1 + SPREAD))
  gl.uniform1f(u.size, scene.size)
  gl.uniform1f(u.travel, travel)
  gl.drawArrays(gl.POINTS, 0, scene.count)
}

function draw() {
  const time = performance.now() / 1000
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  paint(dust, time)
  if (gather > 0 && gather < 1 && title.count) paint(title, time)
}

function loop() {
  draw()
  frame = requestAnimationFrame(loop)
}

const handlers = {
  init,
  layout,
  progress(next) {
    gather = next.gather
    travel = next.travel
  },
  start() {
    if (!gl || running) return
    running = true
    loop()
  },
  stop() {
    running = false
    cancelAnimationFrame(frame)
  },
}

self.onmessage = ({ data }) => handlers[data.type]?.(data.payload)
