import { useLayoutEffect, useMemo, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { buildGraph, journeyLength } from '../lib/gitGraph'
import { techColors } from '../lib/techColors'
import { techIcons } from '../lib/techIcons'
import { useIsDesktop } from '../lib/useDeviceCapabilities'
import { useGitJourney } from '../lib/useGitJourney'
import { useStageDust } from '../lib/useStageDust'

const list = () => ({ current: [] })
const single = () => ({ current: null })
const SHORT = { Typescript: 'TypeScript', Whatsapp: 'WhatsApp', 'IntelliJ IDEA': 'IntelliJ', 'HTML / CSS': 'HTML/CSS' }

function Stroke({ line, width }) {
  const props = { d: line.d, style: { stroke: line.color }, 'data-line': line.id }
  return (
    <>
      <path {...props} strokeWidth={width * 3.2} opacity={0.14} />
      <path {...props} strokeWidth={width} />
    </>
  )
}

/** Punta de flecha: la rama sigue abierta. */
function Arrow({ x, y, color, width }) {
  const size = width * 1.7
  return (
    <path
      d={`M${x - size},${y - size}l${size},${size}l${-size},${size}`}
      strokeWidth={width * 0.85}
      strokeLinejoin="round"
      style={{ stroke: color }}
    />
  )
}

function Commit({ commit, at, dot }) {
  const Icon = techIcons[commit.tech]
  return (
    <li
      data-at={commit.x}
      data-commit={at}
      className="git-commit cursor-grab active:cursor-grabbing"
      style={{ left: commit.x, top: commit.y, '--d': `${dot}px`, '--tc': techColors[commit.tech] ?? '#cbd5e1' }}
    >
      <span className="git-commit__dot">{Icon && <Icon aria-hidden />}</span>
      <span className="git-commit__name">{SHORT[commit.tech] ?? commit.tech}</span>
    </li>
  )
}

/**
 * Trayectoria como un repositorio: la sección es alta y su contenido queda fijo. Al scrollear
 * se arma el título, se achica, y el recorrido avanza de costado: cada etapa abre sus ramas y
 * cada tecnología es un commit, que se puede agarrar y soltar. Las posiciones salen de
 * `gitGraph` y el movimiento de `useGitJourney`.
 */
export default function JourneyGraph({ stages, experience, t, lang }) {
  const es = lang === 'es'
  const desktop = useIsDesktop()
  const [size, setSize] = useState(null)
  const refs = useMemo(
    () => ({
      track: single(),
      stage: single(),
      area: single(),
      title: single(),
      small: single(),
      years: single(),
      intro: single(),
      chrome: single(),
      dust: single(),
      world: single(),
      ink: single(),
      panels: list(),
      glows: list(),
      tips: list(),
    }),
    []
  )

  useLayoutEffect(() => {
    const area = refs.area.current
    const read = () => {
      const next = { width: area.clientWidth, height: area.clientHeight }
      setSize((now) => (now?.width === next.width && now.height === next.height ? now : next))
    }
    read()
    const observer = new ResizeObserver(read)
    observer.observe(area)
    return () => observer.disconnect()
  }, [refs])

  const graph = useMemo(() => size && buildGraph(stages, { ...size, t, experience }), [stages, size, t, experience])
  const { current, api } = useGitJourney({
    refs,
    graph,
    stages,
    desktop,
    locale: es ? 'es-AR' : 'en-US',
  })
  useStageDust({ refs, api, lang })

  const length = journeyLength(stages, desktop)
  const [first, last] = es ? ['Mi', 'recorrido'] : ['My', 'journey']

  return (
    <div
      ref={refs.track}
      className="relative"
      style={{ height: `calc(100lvh + ${(length * 100).toFixed(1)}svh)` }}
    >
      <div ref={refs.stage} className="deck-stage sticky top-0 h-[100lvh] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {stages.map((stage, i) => (
            <div
              key={stage.id}
              ref={(el) => {
                refs.glows.current[i] = el
              }}
              className="git-glow invisible absolute inset-x-0 -top-[10%] bottom-[8%]"
              style={{ '--glow': stage.color }}
            />
          ))}
        </div>
        <div ref={refs.dust} aria-hidden className="pointer-events-none absolute inset-0" />

        <div ref={refs.area} className="absolute inset-x-0 top-0 h-[100svh]">
          {graph && (
            <div
              ref={refs.world}
              className="git-world invisible"
              style={{
                width: graph.width,
                height: graph.height,
                '--name': `${graph.name}px`,
                '--dot': `${graph.stroke * 1.5}px`,
                '--node': `${graph.node}px`,
              }}
            >
              <svg aria-hidden width={graph.width} height={graph.height}>
                <path
                  d={`M0,${graph.mainY}H${graph.today}`}
                  stroke="#7eb0ff"
                  strokeOpacity={0.3}
                  strokeWidth={2}
                  strokeDasharray="2 10"
                />
              </svg>
              <div ref={refs.ink} className="absolute inset-0">
                <svg aria-hidden width={graph.width} height={graph.height}>
                  <Stroke line={graph.trunk} width={graph.stroke * 1.1} />
                  {graph.items.map(({ stage, lines, parallel }, i) => (
                    <g key={stage.id}>
                      {parallel && (
                        <g className="git-stage" data-live={current >= i || undefined}>
                          <Stroke line={parallel} width={graph.stroke} />
                          <Arrow x={graph.today} y={parallel.pieces[0].y0} color={parallel.color} width={graph.stroke} />
                        </g>
                      )}
                      <g className="git-stage" data-live={current === i || undefined}>
                        {lines.map((line) => (
                          <Stroke key={line.id} line={line} width={graph.stroke} />
                        ))}
                        {i === stages.length - 1 &&
                          lines.map((line) => (
                            <Arrow key={line.id} x={graph.today} y={line.commits[0].y} color={line.color} width={graph.stroke} />
                          ))}
                      </g>
                    </g>
                  ))}
                </svg>
              </div>

              {graph.items.map(({ stage, lines, marks }, i) => (
                <div
                  key={stage.id}
                  className="git-stage"
                  data-live={current === i || undefined}
                  style={{ '--c': stage.color }}
                >
                  <div aria-hidden data-at={graph.items[i].front[0]} className="git-pulses">
                    {lines.map((line, j) => (
                      <i
                        key={line.id}
                        className="git-pulse"
                        style={{ offsetPath: `path('${line.d}')`, '--i': j }}
                      />
                    ))}
                  </div>
                  {lines.map((line, j) => (
                    <div key={line.id} style={{ '--c': line.color }}>
                      {line.label && (
                        <span
                          data-at={line.label.on}
                          className="git-lane"
                          style={{ left: line.label.x, top: line.label.y }}
                        >
                          {line.name}
                        </span>
                      )}
                      <ul aria-label={line.name}>
                        {line.commits.map((commit, k) => (
                          <Commit key={commit.tech} commit={commit} at={`${i}-${j}-${k}`} dot={graph.dot} />
                        ))}
                      </ul>
                    </div>
                  ))}
                  {marks.map((mark) => (
                    <span
                      key={mark.label}
                      aria-hidden
                      data-at={mark.x}
                      className="git-date"
                      style={{ left: mark.x, top: graph.mainY + graph.node, '--gap': `${graph.node}px` }}
                    >
                      {mark.label}
                    </span>
                  ))}
                </div>
              ))}

              {graph.items.map(
                ({ stage, parallel }) =>
                  parallel?.labels.map((label, k) => (
                    <span
                      key={`${stage.id}-${k}`}
                      aria-hidden={k > 0 || undefined}
                      data-at={label.on}
                      className="git-lane"
                      style={{ left: label.x, top: label.y, '--c': parallel.color }}
                    >
                      {parallel.name}
                    </span>
                  ))
              )}
              <span
                aria-hidden
                data-at={graph.today}
                className="git-date"
                style={{ left: graph.today, top: graph.mainY + graph.node, '--c': '#e8f1ff', '--gap': `${graph.node}px` }}
              >
                {es ? 'Hoy' : 'Today'}
              </span>

              <div aria-hidden>
                {graph.lines.map((line, i) => (
                  <i
                    key={line.id}
                    ref={(el) => {
                      refs.tips.current[i] = el
                    }}
                    className="git-tip invisible"
                    style={{ '--c': line.color }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="deck-frame pointer-events-none relative mx-auto h-[100svh]">
          <div ref={refs.intro} className="absolute inset-0">
            <span className="deck-label section-label absolute left-0 mb-0">
              {es ? 'Trayectoria' : 'Journey'}
            </span>
            <div className="deck-lead git-lead absolute left-0 text-base leading-relaxed text-slate-300 lg:text-xl lg:leading-relaxed">
              <p>
                {es
                  ? 'De la facultad al trabajo, y todo lo que fui sumando en el camino.'
                  : 'From university to work, and everything I picked up along the way.'}
              </p>
              <p aria-hidden className="git-total">
                <span className="git-total__value">{experience.value}</span>
                <span className="git-total__label">
                  {es ? 'años de experiencia' : 'years of work'}
                  <br />
                  {es ? 'de trabajo' : 'experience'}
                </span>
              </p>
            </div>
          </div>

          <h2 ref={refs.title} className="deck-title absolute left-0 w-max origin-top-left">
            <span className="block text-white">{first} </span>
            <span data-accent className="gradient-text block from-[#5b96ff]! to-[#a3c8ff]!">
              {last}
            </span>
          </h2>
          <p
            ref={refs.small}
            aria-hidden
            className="deck-small invisible absolute left-0 font-extrabold text-white/90"
          >
            {first} {last}
            <span className="git-years">
              <span className="git-years__value">
                <span ref={refs.years} /> {es ? 'años' : 'years'}
              </span>
              <span className="git-years__label">
                <span>{es ? 'de experiencia' : 'of work'}</span> <span>{es ? 'de trabajo' : 'experience'}</span>
              </span>
            </span>
          </p>
          {/* El contador es un dibujo: a los lectores de pantalla les va el total. */}
          <p className="sr-only">{experience.label}</p>

          <ol>
            {stages.map((stage, i) => (
              <li
                key={stage.id}
                ref={(el) => {
                  refs.panels.current[i] = el
                }}
                className="git-panel absolute inset-x-0 opacity-0 lg:flex lg:items-start lg:justify-between lg:gap-[3em]"
                style={{ top: graph?.textTop, '--c': stage.color }}
              >
                <div className="lg:shrink-0">
                  <p className="font-mono text-[0.85em] leading-tight text-accent-light">
                    <span className="text-white">{String(i + 1).padStart(2, '0')}</span> /{' '}
                    {String(stages.length).padStart(2, '0')}
                    <span aria-hidden className="mx-[0.6em] text-slate-600">
                      —
                    </span>
                    {t(stage.period)}
                    {stage.note && <span className="text-slate-400"> · {t(stage.note)}</span>}
                  </p>
                  <h3 className="git-panel__title">
                    {t(stage.title)}
                  </h3>
                  <p className="git-panel__place">{t(stage.place)}</p>
                </div>
                {stage.highlights && (
                  <ul className="mt-[0.7em] space-y-[0.35em] text-[0.95em] leading-[1.45] text-slate-300 lg:mr-[84px] lg:mt-[1.9em] lg:max-w-[32em] lg:text-[1.12em]">
                    {t(stage.highlights).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div ref={refs.chrome} className="invisible">
            <nav
              aria-label={es ? 'Elegir etapa' : 'Choose a stage'}
              className="pointer-events-auto absolute inset-x-0 bottom-3 flex gap-1.5 lg:hidden"
            >
              {stages.map((stage, i) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => api.current.goTo(i)}
                  aria-label={`${t(stage.title)}, ${t(stage.place)}`}
                  aria-current={i === current}
                  className="group flex h-6 flex-1 items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
                >
                  <span
                    aria-hidden
                    className={`h-[3px] w-full rounded-full transition-colors duration-300 ${
                      i === current ? 'bg-accent-light' : 'bg-white/25 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              ))}
            </nav>
            <a
              href="#contact"
              className="deck-skip pointer-events-auto absolute right-0 inline-flex items-center gap-1.5 rounded py-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            >
              <span className="lg:hidden">
                {es ? 'Saltar' : 'Skip'}
                <span className="sr-only">{es ? ' a Contacto' : ' to Contact'}</span>
              </span>
              <span className="hidden lg:inline">{es ? 'Ir a Contacto' : 'Go to Contact'}</span>
              <ArrowDown size={14} aria-hidden className="text-accent-light" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
