/**
 * Escena del mar de partículas del Hero. Corre en un worker (ver el porqué en
 * `heroScene.js`) y en WebGL2 directo.
 *
 * El oleaje de fondo son senos calculados en el shader. Las ondas que deja el cursor son
 * agua simulada: una grilla chica de alturas que se resuelve acá en cada cuadro y viaja a
 * la placa como textura. X va a la derecha, Y hacia arriba y Z hacia la cámara.
 */

// Un canvas enorme (monitor 4K) no se ve mejor con más píxeles, pero sí cuesta más.
const MAX_PIXELS = 3_200_000

const FOV = Math.tan((24 * Math.PI) / 180)
const CAMERA_Y = 400
const CAMERA_Z = 900
const PITCH = 0.26

// El mar va desde acá (más abajo de la pantalla: una ola alta deja ver más) al horizonte.
const NEAR_Z = 620
const FAR_Z = -1600

// Agua simulada: celdas de 20 unidades sobre un rectángulo que cubre todo el mar.
const CELL = 20
const COLS = 200
const ROWS = 116
const WATER_LEFT = (-COLS * CELL) / 2
const WATER_BACK = FAR_Z - 40
const WAVE_SPEED = 0.12 // (celdas por paso)²: por encima de 0.5 se vuelve inestable
const WAVE_DECAY = 0.993

const COMMON = `
uniform vec4 uCamera; // x, y, seno y coseno de la inclinación
uniform vec2 uLens;   // ancho y alto del campo visual
uniform vec4 uQuiet;  // rectángulo del texto, en pantalla (-1..1)
uniform float uTime, uAge, uPixel;
out vec4 vColor;
vec4 project(vec3 p){
  vec3 d = p - vec3(uCamera.xy, ${CAMERA_Z.toFixed(1)});
  float w = -d.y*uCamera.z - d.z*uCamera.w;
  return vec4(d.x/uLens.x, (d.y*uCamera.w - d.z*uCamera.z)/uLens.y, 0.0, w);
}
// Detrás del texto los puntos van más tenues y con un tope de brillo: ni la cresta de una
// ola tiene que competir con las letras.
float quiet(vec2 s, float light){
  vec2 d = max(max(uQuiet.xy - s, s - uQuiet.zw), 0.0);
  float away = smoothstep(0.0, 0.3, length(d));
  return min(light*mix(0.36, 1.0, away), mix(0.13, 3.0, away*away));
}
// Un punto de menos de un píxel titila al moverse: se dibuja de un píxel y más tenue.
void place(vec4 clip, float size, vec3 color, float light){
  float px = size*uPixel/max(clip.w, 1.0);
  float shown = max(px, 1.6);
  light *= min(1.0, px*px/(shown*shown)*1.5);
  gl_Position = clip.w < 60.0 || light < 0.004 ? vec4(2.0, 2.0, 0.0, 1.0) : clip;
  gl_PointSize = min(shown, 40.0);
  vColor = vec4(color*light, 1.0);
}`

const SEA_VERTEX = `#version 300 es
layout(location=0) in vec4 aPoint; // -1..1 a lo ancho, z, y dos números al azar
uniform sampler2D uWater;
uniform vec4 uHand;   // dónde está el cursor sobre el agua, su fuerza y su radio
uniform vec3 uOrigin; // de dónde nace el mar al entrar (x, z) y cuánto creció el oleaje
uniform float uSpread;
${COMMON}
void main(){
  float r1 = aPoint.z, r2 = aPoint.w;
  float away = (${NEAR_Z.toFixed(1)} - aPoint.y)/${(NEAR_Z - FAR_Z).toFixed(1)};
  vec3 p = vec3(aPoint.x*uSpread*(740.0 + away*1210.0), 0.0, aPoint.y);
  float t = uTime;

  p.y = sin(p.x*0.0042 + p.z*0.003 + t*0.55)*58.0
      + sin(p.x*0.0021 - p.z*0.0062 + 1.3 - t*0.42)*46.0
      + sin((p.x + p.z)*0.011 + t*0.9)*11.0;
  p.y *= uOrigin.z;

  // Ondas: suben el punto y además lo corren hacia la cresta, como en el agua.
  vec2 uv = (p.xz - vec2(${WATER_LEFT.toFixed(1)}, ${WATER_BACK.toFixed(1)}))/vec2(${(COLS * CELL).toFixed(1)}, ${(ROWS * CELL).toFixed(1)});
  vec2 cell = 1.0/vec2(${COLS}.0, ${ROWS}.0);
  float wave = texture(uWater, uv).r;
  vec2 slope = vec2(texture(uWater, uv + vec2(cell.x, 0.0)).r - texture(uWater, uv - vec2(cell.x, 0.0)).r,
                    texture(uWater, uv + vec2(0.0, cell.y)).r - texture(uWater, uv - vec2(0.0, cell.y)).r);
  p.y += wave;
  p.xz += clamp(slope*0.7, -26.0, 26.0);

  // El hueco que abre el cursor, con su borde levantado.
  vec2 d = p.xz - uHand.xy;
  float l = length(d) + 0.001, r = uHand.w;
  float push = exp(-(l*l)/(r*r))*uHand.z;
  float ring = exp(-pow((l - r*1.35)/(r*0.6), 2.0))*uHand.z;
  p.xz += d/l*push*r;
  p.y += ring*r*0.42 - exp(-(l*l)/(r*r*17.0))*r*0.6*uHand.z;

  // Entrada: el mar se enciende desde la foto hacia afuera y cada punto sube a su lugar.
  float start = length(p.xz - uOrigin.xy)/1900.0 + r1*0.25;
  float born = clamp((uAge - start)/1.3, 0.0, 1.0);
  float front = sin(born*3.1416);
  born = 1.0 - pow(1.0 - born, 3.0);
  p.y -= (1.0 - born)*(120.0 + r2*220.0);

  float k = clamp((p.y + 95.0)/210.0, 0.0, 1.0);
  float lift = clamp(abs(wave)*0.030 + length(slope)*0.045, 0.0, 1.0);
  float glow = max(ring*0.55, lift);
  vec3 color = mix(vec3(0.17, 0.39, 0.92), vec3(0.50, 0.38, 1.0), clamp(0.12 - p.x/1700.0, 0.0, 0.75));
  color = mix(color, vec3(0.64, 0.82, 1.0), clamp(k*k*0.75 + glow*0.55, 0.0, 1.0));
  color = mix(color, vec3(0.42, 0.95, 0.92), lift*0.45);
  // El borde del hueco lleva los colores de la carta: magenta y violeta a turquesa.
  float side = 0.5 + 0.5*d.x/l;
  vec3 rim = mix(mix(vec3(0.95, 0.36, 0.78), vec3(0.50, 0.42, 1.0), smoothstep(0.0, 0.5, side)), vec3(0.25, 0.85, 0.90), smoothstep(0.45, 1.0, side));
  color = mix(color, rim, clamp(ring*1.1, 0.0, 0.85));
  float spark = step(0.988, r2);
  float light = 0.25 + k*0.70 + glow*0.6 + front*0.5 + spark*(0.35 + 0.35*sin(t*1.7 + r1*60.0));
  light *= mix(1.0, 0.16, smoothstep(0.40, 1.0, away))*born;

  vec4 clip = project(p);
  light = quiet(clip.xy/max(clip.w, 1.0), light);
  place(clip, 1.7 + k*2.1 + glow*1.5 + spark*3.0, color, light);
}`

// El polvo que flota sobre el agua: sube despacio y también esquiva el cursor.
const DUST_VERTEX = `#version 300 es
layout(location=0) in vec4 aSeed;
uniform vec4 uPointer; // en pantalla (-1..1), fuerza y proporción
${COMMON}
void main(){
  float life = fract(aSeed.y + uTime*(0.010 + aSeed.w*0.014));
  float z = 420.0 - aSeed.z*1500.0;
  float reach = (${CAMERA_Z.toFixed(1)} - z)*uLens.x*1.15;
  vec3 p = vec3((aSeed.x*2.0 - 1.0)*reach + sin(uTime*0.31 + aSeed.w*40.0)*26.0, -40.0 + life*(560.0 + aSeed.z*560.0), z);
  vec4 clip = project(p);
  vec2 s = clip.xy/max(clip.w, 1.0);
  vec2 d = (s - uPointer.xy)*vec2(uPointer.w, 1.0);
  float l = length(d) + 0.0001;
  float near = exp(-(l*l)/0.075)*uPointer.z;
  s += d/l*near*0.20/vec2(uPointer.w, 1.0);
  clip.xy = s*clip.w;
  float light = smoothstep(0.0, 0.12, life)*(1.0 - smoothstep(0.55, 1.0, life));
  light *= (0.30 + 0.30*sin(uTime*(0.6 + aSeed.w) + aSeed.x*50.0) + near*0.9)*smoothstep(0.6, 2.2, uAge);
  light = quiet(s, light);
  place(clip, 2.2 + aSeed.w*aSeed.w*4.6 + near*1.5, mix(vec3(0.42, 0.64, 1.0), vec3(0.66, 0.56, 1.0), aSeed.x*0.8), light);
}`

const POINT_FRAGMENT = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 outColor;
void main(){
  float a = smoothstep(0.5, 0.14, length(gl_PointCoord - 0.5));
  vec3 c = vColor.rgb*a;
  outColor = vec4(c, max(c.r, max(c.g, c.b)));
}`

// Un triángulo que cubre todo, para el resplandor: la misma imagen, chica y desenfocada.
const SCREEN_VERTEX = `#version 300 es
out vec2 vUv;
void main(){ vUv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(vUv*2.0 - 1.0, 0.0, 1.0); }`
const BLUR = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uStep;
uniform float uGain;
out vec4 outColor;
void main(){
  vec4 sum = texture(uImage, vUv)*0.1964;
  for (int i = 1; i <= 4; i++) {
    float o = float(i)*1.4, k = i == 1 ? 0.1748 : i == 2 ? 0.1210 : i == 3 ? 0.0680 : 0.0380;
    sum += (texture(uImage, vUv + uStep*o) + texture(uImage, vUv - uStep*o))*k;
  }
  outColor = sum*uGain;
}`

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function compile(gl, vertex, fragment) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error(`particleSea: ${gl.getProgramInfoLog(program)}`)
  }
  const uniforms = {}
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) ?? 0
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(program, i)
    uniforms[name] = gl.getUniformLocation(program, name)
  }
  return { program, ...uniforms }
}

/** El agua: ecuación de onda sobre la grilla, con los bordes que absorben. */
function createWater() {
  const height = new Float32Array(COLS * ROWS)
  const speed = new Float32Array(COLS * ROWS)
  const edge = new Float32Array(COLS * ROWS)
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const border = Math.min(i, j, COLS - 1 - i, ROWS - 1 - j)
      edge[j * COLS + i] = WAVE_DECAY * clamp(0.8 + border * 0.025, 0, 1)
    }
  }
  return {
    height,
    /** Hunde el agua alrededor de un punto. */
    dip(x, z, radius, amount) {
      const ci = (x - WATER_LEFT) / CELL - 0.5
      const cj = (z - WATER_BACK) / CELL - 0.5
      const r = radius / CELL
      const [i0, i1] = [Math.max(1, Math.floor(ci - r * 2.5)), Math.min(COLS - 2, Math.ceil(ci + r * 2.5))]
      const [j0, j1] = [Math.max(1, Math.floor(cj - r * 2.5)), Math.min(ROWS - 2, Math.ceil(cj + r * 2.5))]
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          height[j * COLS + i] -= amount * Math.exp(-((i - ci) ** 2 + (j - cj) ** 2) / (r * r))
        }
      }
    },
    step() {
      for (let j = 1; j < ROWS - 1; j++) {
        for (let i = 1, c = j * COLS + 1; i < COLS - 1; i++, c++) {
          const around = height[c - 1] + height[c + 1] + height[c - COLS] + height[c + COLS]
          speed[c] = (speed[c] + (around - 4 * height[c]) * WAVE_SPEED) * edge[c]
        }
      }
      for (let c = 0; c < height.length; c++) height[c] = (height[c] + speed[c]) * 0.998
    },
  }
}

/** Arma la escena. Devuelve `null` si el equipo no puede dibujarla con la placa de video. */
function createScene({ canvas, animate, settled }) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false, // Los puntos ya salen suaves del shader.
    depth: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  const water = createWater()
  let sea, dust, blur, empty, seaPoints, dustPoints, waterTexture
  let glow = null

  function pointsBuffer() {
    const vao = gl.createVertexArray()
    const buffer = gl.createBuffer()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0)
    return {
      vao,
      count: 0,
      key: '',
      fill(data) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
        this.count = data.length / 4
      },
    }
  }

  function texture(unit, format, w, h) {
    const created = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, created)
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h)
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) gl.texParameteri(gl.TEXTURE_2D, key, value)
    return created
  }

  function setup() {
    sea = compile(gl, SEA_VERTEX, POINT_FRAGMENT)
    dust = compile(gl, DUST_VERTEX, POINT_FRAGMENT)
    blur = compile(gl, SCREEN_VERTEX, BLUR)
    empty = gl.createVertexArray()
    seaPoints = pointsBuffer()
    dustPoints = pointsBuffer()
    waterTexture = texture(0, gl.R16F, COLS, ROWS)
    glow = null
    gl.useProgram(sea.program)
    gl.uniform1i(sea.uWater, 0)
    gl.useProgram(blur.program)
    gl.uniform1i(blur.uImage, 1)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE) // luz sobre luz
    gl.clearColor(0, 0, 0, 0)
  }

  let width = 1
  let height = 1
  let aspect = 1.6
  let quality = 1
  let bloom = true
  let share = 1 // qué parte de los puntos se dibuja
  let frame = 0
  let last = 0
  let clock = 4 // el oleaje ya viene andando
  let age = animate && !settled ? 0 : 60
  let lost = false
  let page = null
  let announced = false
  let quiet = [-2, -2, -2, -2]
  const origin = { x: 400, z: 0 }
  let surge = 0 // cuánto levantó el oleaje el scroll

  // La cámara acompaña apenas al cursor y al scroll.
  const look = { x: 0, y: 0 }
  const camera = () => {
    const pitch = PITCH + look.y * 0.02
    return { x: look.x * 70, y: CAMERA_Y - look.y * 36 + clamp(-top, 0, 1200) * 0.16, sin: Math.sin(pitch), cos: Math.cos(pitch) }
  }

  /** Altura del oleaje en un punto: la misma cuenta que hace el shader. */
  const swell = (x, z) =>
    (Math.sin(x * 0.0042 + z * 0.003 + clock * 0.55) * 58 +
      Math.sin(x * 0.0021 - z * 0.0062 + 1.3 - clock * 0.42) * 46 +
      Math.sin((x + z) * 0.011 + clock * 0.9) * 11) *
    (1 + surge * 0.55)

  /** Punto del agua que queda debajo de un punto de la pantalla (px), o `null` en el cielo. */
  function onWater(x, y) {
    const { x: cx, y: cy, sin, cos } = camera()
    const u = ((x / width) * 2 - 1) * FOV * aspect
    const v = (1 - (y / height) * 2) * FOV
    const down = sin - v * cos
    if (down < 0.02) return null
    // Primero contra el agua quieta, y después se corrige con la altura de la ola.
    let hit
    for (let i = 0, level = 0; i < 4; i++) {
      const along = (cy - level) / down
      hit = { x: cx + u * along, z: CAMERA_Z - (cos + v * sin) * along }
      level += (swell(hit.x, Math.max(hit.z, FAR_Z)) - level) * 0.7
    }
    return hit.z < FAR_Z ? null : hit
  }

  function resize() {
    width = page.width
    height = page.height
    aspect = width / height
    const ratio = Math.min(page.ratio, 2) * quality
    const scale = Math.min(ratio, Math.sqrt(MAX_PIXELS / (width * height)))
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
  }

  /** Reparte los puntos: a lo ancho según la pantalla, a lo largo siempre igual. */
  function fillPoints() {
    const cols = Math.round(clamp(aspect * 260, 150, 540))
    const key = String(cols)
    if (seaPoints.key === key) return
    seaPoints.key = key
    const rows = 214
    const data = new Float32Array(cols * rows * 4)
    let o = 0
    // Primero la mitad de los puntos salteada y después la otra: así se puede dibujar sólo
    // la primera en un equipo lento sin que quede medio mar vacío.
    for (const half of [0, 1]) {
      for (let j = 0; j < rows; j++) {
        for (let i = (j + half) % 2; i < cols; i += 2) {
          data[o++] = ((i + Math.random()) / cols) * 2 - 1
          data[o++] = NEAR_Z + ((j + Math.random()) / rows) * (FAR_Z - NEAR_Z)
          data[o++] = Math.random()
          data[o++] = Math.random()
        }
      }
    }
    seaPoints.fill(data)
    dustPoints.fill(Float32Array.from({ length: Math.round(clamp(aspect * 260, 130, 460)) * 4 }, Math.random))
  }

  function layout() {
    fillPoints()
    // El bloque de texto, sin la barra de arriba, pasado a coordenadas de pantalla.
    const { photo, texts } = page
    if (texts.length) {
      const edge = (pick, index) => pick(...texts.map((rect) => rect[index]))
      quiet = [
        (edge(Math.min, 0) / width) * 2 - 1,
        1 - (edge(Math.max, 3) / height) * 2,
        (edge(Math.max, 2) / width) * 2 - 1,
        1 - (edge(Math.min, 1) / height) * 2,
      ]
    }
    const start = onWater(photo.left + photo.width / 2, photo.top + photo.height)
    if (start) Object.assign(origin, start)
  }

  const pointer = { active: false, x: 0, y: 0 }
  // El cursor sobre el agua y sobre la pantalla: siguen al real con un poco de retraso.
  const hand = { x: 0, z: 0, force: 0 }
  const dot = { x: 0, y: 0, force: 0 }
  let top = 0
  let lastTop = 0
  let pending = 0
  let nextDrop = 2.6
  const drops = []

  function step(dt) {
    clock += dt
    age += dt
    const ease = (rate) => 1 - Math.exp(-dt * rate)
    const px = pointer.x
    const py = pointer.y - top
    look.x += ((pointer.active ? px / width - 0.5 : 0) - look.x) * ease(2.4)
    look.y += ((pointer.active ? clamp(py / height - 0.5, -0.6, 0.6) : 0) - look.y) * ease(2.4)

    // El scroll levanta el oleaje un momento.
    surge += (clamp(Math.abs(top - lastTop) / 40, 0, 1) - surge) * ease(top === lastTop ? 1.6 : 6)
    lastTop = top

    dot.x += ((px / width) * 2 - 1 - dot.x) * ease(11)
    dot.y += (1 - (py / height) * 2 - dot.y) * ease(11)
    dot.force += ((pointer.active ? 1 : 0) - dot.force) * ease(4)

    const target = pointer.active ? onWater(px, py) : null
    if (target) {
      // Si venía de afuera aparece donde está, sin cruzar todo el mar.
      if (hand.force < 0.03) Object.assign(hand, target)
      const before = { x: hand.x, z: hand.z }
      hand.x += (target.x - hand.x) * ease(10)
      hand.z += (target.z - hand.z) * ease(10)
      const moved = Math.hypot(hand.x - before.x, hand.z - before.z)
      if (moved > 0.5) water.dip(hand.x, hand.z, 46 + reach(hand.z) * 34, Math.min(moved * 0.4, 8.5) * hand.force)
    }
    hand.force += ((target ? 1 : 0) - hand.force) * ease(target ? 5 : 2.6)

    for (const { x, y } of drops.splice(0)) {
      const splash = onWater(x, y - top)
      if (splash) water.dip(splash.x, splash.z, 60 + reach(splash.z) * 40, 135)
    }
    // Sin nadie moviendo nada, cada tanto cae una gota.
    nextDrop -= dt
    if (nextDrop < 0) {
      nextDrop = 2.4 + Math.random() * 2.6
      const drop = onWater(Math.random() * width, height * (0.5 + Math.random() * 0.5))
      if (drop) water.dip(drop.x, drop.z, 56, 80)
    }

    // El agua avanza a paso fijo, sin importar los Hz de la pantalla.
    pending = Math.min(pending + dt * 60, 3)
    for (; pending >= 1; pending--) water.step()
  }

  // Cuánto más lejos, más grande el hueco: si no, en el horizonte no se vería.
  const reach = (z) => clamp((NEAR_Z - z) / 1400, 0, 1.2)

  function glowBuffers() {
    const w = Math.max(1, canvas.width >> 2)
    const h = Math.max(1, canvas.height >> 2)
    if (glow?.w === w && glow.h === h) return glow
    glow?.targets.forEach(({ image, target }) => {
      gl.deleteTexture(image)
      gl.deleteFramebuffer(target)
    })
    const make = (tw, th) => {
      const image = texture(1, gl.RGBA8, tw, th)
      const target = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, target)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, image, 0)
      return { image, target, w: tw, h: th }
    }
    return (glow = { w, h, targets: [make(w * 2, h * 2), make(w, h), make(w, h)] })
  }

  function drawGlow() {
    const { targets: [half, main, pass] } = glowBuffers()
    // Se achica en dos veces: de una sola se perderían puntos y el brillo titilaría.
    const shrink = (from, fw, fh, to) => {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, from)
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to.target)
      gl.blitFramebuffer(0, 0, fw, fh, 0, 0, to.w, to.h, gl.COLOR_BUFFER_BIT, gl.LINEAR)
    }
    shrink(null, canvas.width, canvas.height, half)
    shrink(half.target, half.w, half.h, main)

    gl.useProgram(blur.program)
    gl.bindVertexArray(empty)
    gl.activeTexture(gl.TEXTURE1)
    gl.viewport(0, 0, main.w, main.h)
    gl.bindFramebuffer(gl.FRAMEBUFFER, pass.target)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.bindTexture(gl.TEXTURE_2D, main.image)
    gl.uniform2f(blur.uStep, 1 / main.w, 0)
    gl.uniform1f(blur.uGain, 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.bindTexture(gl.TEXTURE_2D, pass.image)
    gl.uniform2f(blur.uStep, 0, 1 / main.h)
    gl.uniform1f(blur.uGain, 0.85)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function draw() {
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, waterTexture)
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, COLS, ROWS, gl.RED, gl.FLOAT, water.height)

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)

    const { x, y, sin, cos } = camera()
    for (const [program, points] of [[sea, seaPoints], [dust, dustPoints]]) {
      gl.useProgram(program.program)
      gl.uniform4f(program.uCamera, x, y, sin, cos)
      gl.uniform2f(program.uLens, FOV * aspect, FOV)
      gl.uniform4f(program.uQuiet, ...quiet)
      gl.uniform1f(program.uTime, clock)
      gl.uniform1f(program.uAge, age)
      gl.uniform1f(program.uPixel, (canvas.height / height) * 950 * clamp(height / 900, 0.8, 1.2))
      if (program === sea) {
        gl.uniform4f(sea.uHand, hand.x, hand.z, hand.force, 44 + reach(hand.z) * 52)
        gl.uniform3f(sea.uOrigin, origin.x, origin.z, 1 + surge * 0.55)
        gl.uniform1f(sea.uSpread, aspect / 1.6)
      } else gl.uniform4f(dust.uPointer, dot.x, dot.y, dot.force, aspect)
      gl.bindVertexArray(points.vao)
      gl.drawArrays(gl.POINTS, 0, Math.floor(points.count * share))
    }
    if (bloom) drawGlow()
    if (page && !announced) {
      announced = true
      self.postMessage('ready')
    }
  }

  // Si el equipo no llega a un ritmo fluido se baja primero la nitidez, después se saca el
  // resplandor y la mitad de los puntos y, como último recurso, se deja la imagen quieta.
  // Menos de 25 cuadros por segundo cuenta como lento; los 30 fijos del ahorro de batería, no.
  let slow = 0
  let samples = 0
  let level = 0
  function watchPace(elapsed) {
    samples++
    if (elapsed > 0.04) slow++
    if (samples < 50) return
    if (slow > 25) {
      level++
      if (level === 1) {
        quality = 0.6
        resize()
      } else if (level === 2) {
        bloom = false
        share = 0.5
      } else {
        stop()
        animate = false
      }
    }
    slow = samples = 0
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    const elapsed = (now - last) / 1000
    last = now
    step(clamp(elapsed, 0, 1 / 20))
    draw()
    if (elapsed < 0.25) watchPace(elapsed)
  }

  function start() {
    if (frame || lost || !animate) return
    last = performance.now()
    lastTop = top
    frame = requestAnimationFrame(tick)
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function refresh() {
    if (lost || !page) return
    resize()
    layout()
    if (!frame) draw()
  }

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    lost = true
    stop()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false
    setup()
    refresh()
    start()
  })

  setup()

  return {
    start,
    stop,
    layout(next) {
      page = next
      refresh()
    },
    scroll(next) {
      top = next
    },
    pointer({ x, y, active, press }) {
      if (active) {
        if (!pointer.active && dot.force < 0.03) {
          dot.x = (x / width) * 2 - 1
          dot.y = 1 - ((y - top) / height) * 2
        }
        pointer.x = x
        pointer.y = y
      }
      pointer.active = active
      if (press) drops.push({ x, y })
    },
  }
}

let scene = null
self.onmessage = ({ data: { type, payload } }) => {
  if (type === 'init') {
    scene = createScene(payload)
    if (!scene) self.postMessage('unavailable')
  } else scene?.[type](payload)
}
