import { useCallback, useLayoutEffect, useMemo } from 'react'
import { ArrowDown } from 'lucide-react'
import { deckLength } from '../lib/deckMotion'
import { useProjectDeck } from '../lib/useProjectDeck'
import { useStageDust } from '../lib/useStageDust'
import { useIsDesktop } from '../lib/useDeviceCapabilities'
import { RADIUS } from './DeckCard'
import ProjectCard from './ProjectCard'
import ProjectPanel from './ProjectPanel'

const list = () => ({ current: [] })
const single = () => ({ current: null })

/**
 * Proyectos como un mazo a pantalla completa. La sección es alta y su contenido queda fijo:
 * al scrollear, el título gigante se arma, se achica, y las figuritas van pasando de a una
 * con su información al costado (abajo en mobile). El movimiento vive en `useProjectDeck`.
 *
 * Las figuritas son las mismas `ProjectCard` de la grilla, con su apertura y su dorso.
 */
export default function ProjectsShowcase({
  projects,
  t,
  lang,
  deepLink,
  onOpened,
  onClosed,
  jumpRef,
}) {
  const es = lang === 'es'
  const isDesktop = useIsDesktop()
  const count = projects.length
  const refs = useMemo(
    () => ({
      track: single(),
      stage: single(),
      slot: single(),
      title: single(),
      small: single(),
      intro: single(),
      chrome: single(),
      dust: single(),
      cards: list(),
      shades: list(),
      panels: list(),
      glows: list(),
    }),
    []
  )
  const openRefs = useMemo(() => projects.map(single), [projects])
  const { current, api } = useProjectDeck({ refs, count })
  const length = deckLength(count, isDesktop)

  useLayoutEffect(() => {
    jumpRef.current = (id) => {
      const index = projects.findIndex((project) => project.id === id)
      api.current.goTo(index, { instant: true })
    }
    return () => {
      jumpRef.current = null
    }
  }, [jumpRef, projects, api])

  useStageDust({ refs, api, lang })

  const hover = useCallback((on) => api.current.hover(on), [api])
  const [first, last] = es ? ['Lo que he', 'construido'] : ['What I', 'have built']

  return (
    <section
      ref={refs.track}
      id="projects"
      data-landing="top"
      data-length={length}
      className="relative border-t border-white/5"
      style={{ height: `calc(100lvh + ${(length * 100).toFixed(1)}svh)` }}
    >
      {/* `lvh`: en el celular llega hasta el borde también con las barras escondidas. Lo que
          se lee va adentro de `svh`, que es lo que siempre está a la vista. */}
      <div ref={refs.stage} className="deck-stage sticky top-0 h-[100lvh] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={(el) => {
                refs.glows.current[i] = el
              }}
              className="deck-glow invisible absolute"
              style={{ '--glow': project.glow }}
            />
          ))}
        </div>
        <div ref={refs.dust} aria-hidden className="pointer-events-none absolute inset-0" />

        <div className="deck-frame relative mx-auto h-[100svh]">
          <div ref={refs.intro} className="pointer-events-none absolute inset-0">
            <span className="deck-label section-label absolute left-0 mb-0">
              {es ? 'Proyectos' : 'Projects'}
            </span>
            <p className="deck-lead absolute left-0 text-base leading-relaxed text-slate-300 lg:text-xl lg:leading-relaxed">
              {es
                ? 'Proyectos reales desarrollados en Andersson Consultores, Alexandria Solutions y la UCA.'
                : 'Real projects developed at Andersson Consultores, Alexandria Solutions and UCA.'}
            </p>
            <span className="absolute bottom-10 left-0 hidden items-center gap-3 font-mono text-sm text-slate-300 lg:flex">
              <ArrowDown size={18} aria-hidden className="text-accent-light" />
              {count} {es ? 'proyectos' : 'projects'}
            </span>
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
          </p>

          {projects.map((project, i) => (
            <ProjectPanel
              key={project.id}
              panelRef={(el) => {
                refs.panels.current[i] = el
              }}
              project={project}
              index={i}
              total={count}
              t={t}
              lang={lang}
              onOpen={() => openRefs[i].current?.()}
              onHover={hover}
            />
          ))}

          <div
            ref={refs.slot}
            className="deck-slot absolute"
            onMouseEnter={() => hover(true)}
            onMouseLeave={() => hover(false)}
          >
            {projects.map((project, i) => (
              <div
                key={project.id}
                ref={(el) => {
                  refs.cards.current[i] = el
                }}
                className={`invisible absolute inset-0 will-change-transform ${
                  i === current ? '' : 'pointer-events-none'
                }`}
                style={{ zIndex: count - i }}
              >
                <ProjectCard
                  project={project}
                  t={t}
                  lang={lang}
                  autoOpen={deepLink?.id === project.id ? deepLink : null}
                  onOpened={onOpened}
                  onClosed={onClosed}
                  originRef={refs.slot}
                  openRef={openRefs[i]}
                  current={i === current}
                />
                <div
                  ref={(el) => {
                    refs.shades.current[i] = el
                  }}
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 bg-navy-950 opacity-0 ${RADIUS}`}
                />
              </div>
            ))}
          </div>

          <div ref={refs.chrome} className="invisible">
            <nav
              aria-label={es ? 'Elegir proyecto' : 'Choose a project'}
              className="absolute inset-x-0 bottom-3 flex gap-1.5 lg:inset-x-auto lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:items-end lg:gap-0"
            >
              {projects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => api.current.goTo(i)}
                  aria-label={t(project.title)}
                  aria-current={i === current}
                  className="group flex h-6 flex-1 items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light lg:h-[1.6em] lg:flex-none lg:pl-4"
                >
                  <span
                    aria-hidden
                    className={`hidden font-mono text-xs text-white transition-opacity lg:inline ${
                      i === current ? '' : 'opacity-0 group-hover:opacity-70'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden
                    className={`h-[3px] w-full rounded-full transition-[width,background-color] duration-300 ${
                      i === current
                        ? 'bg-accent-light lg:w-[34px]'
                        : 'bg-white/25 group-hover:bg-white/60 lg:w-[14px]'
                    }`}
                  />
                </button>
              ))}
            </nav>
            <a
              href="#timeline"
              className="deck-skip absolute right-0 inline-flex items-center gap-1.5 rounded py-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            >
              {/* En el teléfono comparte renglón con el título: va la palabra sola. */}
              <span className="lg:hidden">
                {es ? 'Saltar' : 'Skip'}
                <span className="sr-only">{es ? ' a Trayectoria' : ' to Journey'}</span>
              </span>
              <span className="hidden lg:inline">{es ? 'Ir a Trayectoria' : 'Go to Journey'}</span>
              <ArrowDown size={14} aria-hidden className="text-accent-light" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
