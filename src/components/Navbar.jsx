import { useState, useEffect, useRef } from 'react'
import { Globe } from 'lucide-react'
import { navLinks } from '../data/portfolio'
import { useLanguage } from '../context/LanguageContext'
import { scrollToSection, getNavHeight } from '../lib/scrollTo'
import { useCoarsePointer, useMediaQuery } from '../lib/useDeviceCapabilities'
import LanguageHint from './LanguageHint'
import MobileMenu from './MobileMenu'

// Arriba de todo la barra siempre se ve (mismo umbral que usa el fondo).
const TOP_THRESHOLD = 40
// Histéresis del puntero en desktop: revela al entrar en la franja de arriba y
// solo esconde bastante más abajo, para que no parpadee en el borde.
const REVEAL_BELOW = 24
const HIDE_BELOW = 160
// Ruido mínimo de scroll que cuenta como "cambio de dirección" en táctil.
const DIRECTION_DELTA = 6

function MenuToggle({ open, onClick, label, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition active:scale-95 md:hidden ${
        open ? 'border-accent/50 bg-accent/15 text-white' : 'border-white/15 bg-white/5 text-slate-200'
      }`}
      aria-label={label}
      aria-expanded={open}
      aria-controls="mobile-menu"
    >
      <span
        className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[calc(50%-6px)]'
        }`}
      />
      <span
        className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      />
      <span
        className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-[calc(50%+6px)]'
        }`}
      />
    </button>
  )
}

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  // true / false / null = todavía no sabemos dónde está el cursor.
  const pointerNearTop = useRef(null)
  const toggleRef = useRef(null)
  // Desde md los links van en la barra: si se agranda la ventana (o se gira la tablet) con
  // el menú abierto, se cierra; si no, la página quedaría con el scroll bloqueado.
  const inlineNav = useMediaQuery('(min-width: 768px)')
  // Reactivo a propósito: el modo responsive de DevTools (y enchufar/sacar un
  // mouse) cambia el tipo de puntero en caliente. Leerlo una sola vez al montar
  // dejaba el navbar esperando un hover que en táctil nunca llega.
  const coarsePointer = useCoarsePointer()

  // Fondo de la barra + auto-ocultado por scroll.
  // En desktop manda SOLO el puntero (efecto de abajo), también en el Hero: si
  // arriba de todo la dejáramos fija, la barra se comportaría distinto según la
  // sección. Acá el scroll únicamente la esconde si el mouse no está arriba
  // (scroll con rueda o teclado sin mover el cursor).
  // En táctil, donde no hay hover, se usa la dirección del scroll: baja → se
  // esconde, sube → vuelve, y arriba de todo siempre se ve.
  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > TOP_THRESHOLD)

      if (coarsePointer) {
        if (y <= TOP_THRESHOLD) setHidden(false)
        else {
          const delta = y - lastY
          if (delta > DIRECTION_DELTA) setHidden(true)
          else if (delta < -DIRECTION_DELTA) setHidden(false)
        }
      } else if (pointerNearTop.current === false) {
        // Solo si sabemos con certeza que el cursor está lejos del tope.
        setHidden(true)
      }

      lastY = y
    }

    // Al montar (y al cambiar el tipo de puntero) solo sincronizamos el fondo:
    // la barra arranca visible y la esconde el primer movimiento del mouse,
    // porque hasta entonces no sabemos dónde está el cursor.
    pointerNearTop.current = null
    setHidden(false)
    setScrolled(window.scrollY > TOP_THRESHOLD)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [coarsePointer])

  // Desktop: la barra reaparece cuando el mouse se acerca al borde superior.
  useEffect(() => {
    if (coarsePointer) return

    // Entre REVEAL_BELOW y HIDE_BELOW hay una zona muerta a propósito: sin ella
    // la barra parpadea al mover el mouse justo sobre el borde.
    const onPointerMove = (e) => {
      let nearTop
      if (e.clientY <= getNavHeight() + REVEAL_BELOW) nearTop = true
      else if (e.clientY > HIDE_BELOW) nearTop = false
      else return

      // Solo despachamos en los cambios de zona: pointermove dispara decenas de
      // veces por segundo.
      if (nearTop === pointerNearTop.current) return
      pointerNearTop.current = nearTop
      setHidden(!nearTop)
    }

    // Si el mouse sale de la ventana volvemos a "desconocido": esconder la barra
    // al ir hacia la barra de direcciones del navegador se siente brusco.
    const onPointerOut = (e) => {
      if (!e.relatedTarget) pointerNearTop.current = null
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerout', onPointerOut)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerout', onPointerOut)
    }
  }, [coarsePointer])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (inlineNav) setOpen(false)
  }, [inlineNav])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const scrollTo = (id) => {
    if (!open) {
      scrollToSection(id)
      return
    }
    setOpen(false)
    // Dos frames: el bloqueo de scroll se libera en la limpieza de un efecto, y React no
    // garantiza que corra antes del primero. Con el body bloqueado el scroll se perdería.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)))
  }

  // Con el menú abierto la barra se funde con él, sin franja.
  const showBarBackground = scrolled && !open
  // El drawer abierto o el foco por teclado ganan siempre: si no, tabular desde
  // el body mandaría el foco a una barra que está fuera de pantalla.
  const visible = !hidden || open || focusWithin

  return (
    <>
      {/* Hermano del <header>, no hijo: el header se va de pantalla con
          `-translate-y-full`, y adentro el aviso desaparecería exactamente cuando
          tiene que aparecer. La otra mitad de la condición —estar en el Hero— la
          resuelve el propio aviso: al navbar no le corresponde saber qué sección
          se está mirando. */}
      <LanguageHint navbarHidden={!visible} />

      <MobileMenu open={open} onNavigate={scrollTo} />

      <header
        onFocus={(e) => {
          // Solo el foco por TECLADO cuenta (:focus-visible). Con el click del
          // mouse el botón igual queda enfocado, y eso dejaba la barra clavada
          // abierta después de tocar una tab aunque el mouse ya no estuviera
          // arriba. El teclado sí lo necesita: sin esto, tabular desde el body
          // mandaría el foco a una barra fuera de pantalla.
          if (e.target.matches(':focus-visible')) setFocusWithin(true)
        }}
        onBlur={(e) => {
          // Solo cuando el foco sale del header entero: si no, moverse entre
          // botones internos apagaría y prendería la barra en cada tab.
          if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false)
        }}
        className={`mobile-nav-header fixed inset-x-0 top-0 z-50 md:overflow-visible ${
          showBarBackground
            ? 'border-b border-white/[0.08] bg-navy-950 md:bg-navy-950/70 md:backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        } ${
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
        }`}
      >
        <nav className="relative mx-auto flex h-[var(--nav-h)] max-w-6xl items-center justify-between px-6 md:h-auto md:px-10 md:py-7">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="group text-xl font-bold tracking-tight text-white transition hover:text-accent md:text-2xl"
          >
            EE
            <span className="text-accent transition group-hover:text-accent-light">.</span>
          </button>

          {/* Absoluta y no en el flujo del justify-between: así queda centrada
              de verdad y no se corre al cambiar el ancho del logo o de ES/EN. */}
          <ul className="absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="rounded-lg px-4 py-2.5 text-base font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {t(link)}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition duration-300 md:h-auto md:rounded-xl md:px-3 md:py-2 ${
                open
                  ? 'border-accent/30 bg-accent/10 text-white'
                  : 'border-white/10 text-slate-300 hover:border-accent/40 hover:text-white'
              }`}
              aria-label="Toggle language"
            >
              <Globe size={16} />
              {lang.toUpperCase()}
            </button>

            <MenuToggle
              buttonRef={toggleRef}
              open={open}
              onClick={() => setOpen((prev) => !prev)}
              label={
                open
                  ? lang === 'es'
                    ? 'Cerrar menú'
                    : 'Close menu'
                  : lang === 'es'
                    ? 'Abrir menú'
                    : 'Open menu'
              }
            />
          </div>
        </nav>
      </header>
    </>
  )
}
