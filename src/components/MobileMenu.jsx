import { useEffect, useRef } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Download, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { useLanguage } from '../context/LanguageContext'
import { techIcons } from '../lib/techIcons'
import SocialButton from './SocialButton'

const WHATSAPP_URL = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

const EASE = [0.22, 1, 0.36, 1]

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}
// Cada link sube desde abajo de su propio marco (el <li> recorta): se revela, no aparece.
const reveal = {
  hidden: { y: '100%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.6, ease: EASE } },
}

function MenuContent({ onNavigate }) {
  const { lang, t } = useLanguage()
  const es = lang === 'es'
  const firstLink = useRef(null)

  // El foco entra al menú, y lo que queda tapado deja de alcanzarse con Tab o con lector
  // de pantalla.
  useEffect(() => {
    firstLink.current?.focus({ preventScroll: true })
    const covered = [...document.querySelectorAll('main, footer')]
    covered.forEach((el) => el.setAttribute('inert', ''))
    return () => covered.forEach((el) => el.removeAttribute('inert'))
  }, [])

  return (
    <m.div
      id="mobile-menu"
      // Fondo opaco y resplandor en degradado, sin blur: a pantalla completa un desenfoque
      // es lo más caro que se le puede pedir a la GPU de un celular.
      className="fixed inset-0 z-[45] flex flex-col overflow-y-auto overscroll-contain bg-navy-950 bg-[radial-gradient(120%_60%_at_50%_0%,rgba(79,140,255,0.22),transparent_70%)] px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[var(--nav-h)] md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="flex flex-1 flex-col justify-center py-4" aria-label={es ? 'Secciones' : 'Sections'}>
        <m.ul
          className="flex flex-col items-center gap-1"
          variants={list}
          initial="hidden"
          animate="visible"
        >
          {navLinks.map((link, i) => (
            <li key={link.id} className="overflow-hidden">
              <m.div variants={reveal}>
                <button
                  ref={i === 0 ? firstLink : undefined}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="block rounded-2xl px-6 py-2.5 text-[clamp(2.25rem,11vw,3.25rem)] font-extrabold leading-tight tracking-tight text-white transition-colors duration-200 active:text-accent-light focus-visible:text-accent-light focus-visible:outline-none shorter:py-1.5 shorter:text-3xl"
                >
                  {t(link)}
                </button>
              </m.div>
            </li>
          ))}
        </m.ul>
      </nav>

      <m.div
        className="mx-auto flex w-full max-w-sm flex-col items-center gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
      >
        <a
          href={es ? profile.cv.es : profile.cv.en}
          download
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-colors active:bg-accent-light"
        >
          <Download size={16} className="shrink-0" />
          {es ? 'Descargar CV' : 'Download CV'}
        </a>
        {/* Cinco botones en una sola fila: el espacio entre ellos cede en las pantallas más
            angostas en vez de mandar el último a otra línea. */}
        <div className="flex items-center gap-[clamp(0.125rem,calc((100vw-268px)/4),0.75rem)]">
          <SocialButton href={profile.github} icon={Github} label="GitHub" />
          <SocialButton href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
          <SocialButton href={profile.instagram} icon={Instagram} label="Instagram" />
          <SocialButton href={WHATSAPP_URL} icon={techIcons.Whatsapp} label="WhatsApp" />
          <SocialButton href={`mailto:${profile.email}`} icon={Mail} label="Email" />
        </div>
      </m.div>
    </m.div>
  )
}

/**
 * Menú de pantalla completa para mobile, con el formato de Latinsco y NC Camisetas: links
 * grandes centrados que se revelan escalonados y, al pie, al alcance del pulgar, el CV y
 * las redes. El estado (abrir, cerrar, Escape, bloqueo de scroll) lo maneja el Navbar.
 */
export default function MobileMenu({ open, onNavigate }) {
  return <AnimatePresence>{open && <MenuContent onNavigate={onNavigate} />}</AnimatePresence>
}
