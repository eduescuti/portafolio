import { techIcons } from '../lib/techIcons'
import { techColors } from '../lib/techColors'

/**
 * El stack como una fila de logos sueltos, sin chip ni nombre a la vista (el nombre sale al
 * pasar el mouse y lo leen los lectores de pantalla). El tamaño va en `em`, lo pone el padre.
 */
export default function TechLogos({ items, max = 8, label, className = '' }) {
  return (
    <ul aria-label={label} className={`flex items-center gap-[0.36em] lg:gap-[0.52em] ${className}`}>
      {items
        .filter((name) => techIcons[name])
        .slice(0, max)
        .map((name) => {
          const Icon = techIcons[name]
          return (
            <li key={name} title={name} className="tech-logo" style={{ '--tc': techColors[name] ?? '#cbd5e1' }}>
              <Icon aria-hidden />
              <span className="sr-only">{name}</span>
            </li>
          )
        })}
    </ul>
  )
}
