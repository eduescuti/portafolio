import { memo } from 'react'
import { ExternalLink, RotateCw } from 'lucide-react'
import { Highlighted } from './DeckCard'
import TechLogos from './TechLogos'

/**
 * Lo que se lee de un proyecto mientras su figurita está al frente del mazo: qué es y con qué
 * está hecho. Los números y qué hice van sólo en el dorso, para no repetirlos. Las medidas van
 * en `em`: el tamaño base lo pone `.deck-stage` según el alto y el ancho de la pantalla, así
 * el bloque entero crece o se achica junto.
 *
 * `memo`: al pasar de proyecto, en pleno scroll, no hay que volver a armar los diez.
 */
export default memo(function ProjectPanel({ project, index, total, t, lang, openRef, onHover, panels }) {
  const es = lang === 'es'
  const title = t(project.title)

  return (
    <div
      ref={(el) => {
        panels.current[index] = el
      }}
      className="deck-panel invisible absolute inset-x-0 flex flex-col items-start lg:right-auto lg:w-[30em] lg:justify-center"
    >
      <p className="font-mono text-[0.85em] leading-tight text-accent-light">
        <span className="text-white">{String(index + 1).padStart(2, '0')}</span> / {total}
        <span aria-hidden className="mx-[0.6em] text-slate-600">
          —
        </span>
        {t(project.subtitle)}
      </p>

      <h3
        className={`mt-[0.35em] text-balance font-extrabold leading-[1.04] tracking-tight text-white ${
          title.length > 24 ? 'text-[1.6em] lg:text-[2.6em]' : 'text-[min(1.95em,7.3vw)] lg:text-[3.4em]'
        }`}
      >
        {title}
      </h3>

      <p className="mt-[0.7em] shrink-0 text-[1.1em] leading-[1.5] text-slate-300 lg:mt-[1em] lg:text-[1.28em] lg:leading-[1.55]">
        <Highlighted text={t(project.summary)} />
      </p>

      {/* En el teléfono se queda con el alto que sobre entre el texto y los botones. */}
      <div className="flex min-h-0 w-full flex-1 items-center lg:mt-[1.7em] lg:flex-none">
        <TechLogos
          items={project.tech}
          label={es ? 'Tecnologías' : 'Technologies'}
          className="text-[min(1.95em,(100vw-48px)/10.6)] max-lg:w-full max-lg:justify-between lg:text-[2.05em]"
        />
      </div>

      <div className="mt-[0.9em] flex w-full shrink-0 gap-[0.7em] lg:mt-[1.7em] lg:w-auto">
        <button
          type="button"
          onClick={() => openRef.current?.()}
          onMouseEnter={() => onHover(true)}
          onMouseLeave={() => onHover(false)}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-[#2f6ff0] px-5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(47,111,240,0.45)] transition-colors hover:bg-[#3f7dfa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 lg:h-12 lg:flex-none lg:px-4 lg:text-[15px] xl:px-6"
        >
          <RotateCw size={16} aria-hidden className="shrink-0" />
          {es ? 'Ver el detalle' : 'See the details'}
        </button>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${es ? 'Ir al proyecto' : 'Visit project'}: ${title}`}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-navy-950/80 px-3 text-sm font-bold text-white transition-colors hover:border-accent-light/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light lg:h-12 lg:px-4 lg:text-[15px] xl:px-5"
          >
            <ExternalLink size={16} aria-hidden className="shrink-0" />
            <span className="hidden sm:inline">{es ? 'Ir al proyecto' : 'Visit project'}</span>
          </a>
        )}
      </div>
    </div>
  )
})
