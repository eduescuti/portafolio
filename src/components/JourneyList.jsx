import { techColors } from '../lib/techColors'
import { techIcons } from '../lib/techIcons'

/**
 * Trayectoria quieta: las mismas ramas y commits, una etapa debajo de la otra. Es para quien
 * pidió menos movimiento y para pantallas muy bajas, donde las ramas no entran.
 */
export default function JourneyList({ stages, experience, t, lang }) {
  const es = lang === 'es'
  return (
    <div className="section-container">
      <span className="section-label">{es ? 'Trayectoria' : 'Journey'}</span>
      <h2 className="text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
        {es ? 'Mi recorrido' : 'My journey'}
      </h2>
      <p className="mb-10 mt-3 text-lg font-bold text-accent-light">{experience.label}</p>
      <ol className="space-y-14 border-l-4 border-[#e8f1ff] pl-6 lg:pl-10">
        {stages.map((stage) => (
          <li key={stage.id} className="relative" style={{ '--c': stage.color }}>
            <span
              aria-hidden
              className="absolute -left-[34px] top-0 h-4 w-4 rounded-full border-[3px] border-[var(--c)] bg-navy-950 lg:-left-[50px]"
            />
            <p className="font-mono text-xs text-accent-light">
              {t(stage.period)}
              {stage.note && <span className="text-slate-400"> · {t(stage.note)}</span>}
            </p>
            <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">{t(stage.title)}</h3>
            <p className="mt-1 text-accent-light">{t(stage.place)}</p>
            {stage.highlights && (
              <ul className="mt-3 space-y-1 text-sm text-slate-300">
                {t(stage.highlights).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            {stage.branches.map((branch) => (
              <div key={t(branch.name)} className="mt-5">
                <p className="font-mono text-xs text-slate-400">{t(branch.name)}</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-3">
                  {branch.tech.map((name) => {
                    const Icon = techIcons[name]
                    return (
                      <li
                        key={name}
                        className="tech-logo flex items-center gap-2"
                        style={{ '--tc': techColors[name] ?? '#cbd5e1' }}
                      >
                        {Icon && <Icon aria-hidden className="text-xl" />}
                        <span className="text-xs font-semibold text-slate-200">{name}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </li>
        ))}
      </ol>
    </div>
  )
}
