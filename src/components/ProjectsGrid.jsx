import Reveal from './Reveal'
import ProjectCard from './ProjectCard'

/**
 * Proyectos en grilla: todas las figuritas a la vista, sin movimiento atado al scroll. Es la
 * versión para quien prefiere movimiento reducido y para pantallas muy bajas (un teléfono
 * acostado), donde el mazo a pantalla completa no entra.
 */
export default function ProjectsGrid({ projects, t, lang, deepLink, onOpened, onClosed }) {
  // Con cantidad impar de proyectos, la última figurita quedaría sola en la segunda columna.
  const isOddLast = (i) => projects.length % 2 === 1 && i === projects.length - 1

  return (
    <section id="projects" className="relative overflow-hidden border-t border-white/5">
      <div className="section-container">
        <Reveal>
          <span className="section-label">{lang === 'es' ? 'Proyectos' : 'Projects'}</span>
        </Reveal>

        <Reveal
          as="h2"
          delay={80}
          className="mb-4 text-5xl font-extrabold leading-none tracking-tighter text-white sm:text-7xl lg:text-8xl"
        >
          {lang === 'es' ? 'Lo que he construido' : 'What I have built'}
        </Reveal>

        <Reveal delay={160}>
          <p className="mb-10 max-w-2xl text-lg text-slate-400">
            {lang === 'es'
              ? 'Proyectos reales desarrollados en Andersson Consultores, Alexandria Solutions y la UCA. Tocá cualquier carta para darla vuelta.'
              : 'Real projects developed at Andersson Consultores, Alexandria Solutions and UCA. Tap any card to flip it.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={(i % 2) * 80}
              className={`min-w-0 ${
                // Cantidad impar: la última ocupa las dos columnas pero con el ancho de una
                // sola (mitad del contenedor menos media separación, `gap-6` = 1.5rem) y
                // queda centrada, en vez de quedar huérfana a la izquierda.
                isOddLast(i)
                  ? 'sm:col-span-2 sm:w-[calc((100%-1.5rem)/2)] sm:justify-self-center'
                  : ''
              }`}
            >
              <ProjectCard
                project={project}
                t={t}
                lang={lang}
                autoOpen={deepLink?.id === project.id ? deepLink : null}
                onOpened={onOpened}
                onClosed={onClosed}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
