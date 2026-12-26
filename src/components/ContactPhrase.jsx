import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { textStream } from '../lib/contactSky'
import { useContactSky } from '../lib/useContactSky'
import { ContactErrors, ContactNetworks, ContactNotice, ContactSent, Gotcha } from './ContactParts'

const EMPTY = { name: '', email: '', message: '' }
const phrase = {
  es: [
    '“Hola Eduardo, soy ',
    { id: 'name', hint: 'tu nombre', label: 'Tu nombre', after: '.' },
    ' Te escribo porque ',
    { id: 'message', hint: 'contame tu idea', label: 'Tu mensaje' },
    ' y podés responderme a ',
    { id: 'email', hint: 'tu@email.com', label: 'Tu email', after: '.”' },
  ],
  en: [
    "“Hi Eduardo, I'm ",
    { id: 'name', hint: 'your name', label: 'Your name', after: '.' },
    " I'm writing because ",
    { id: 'message', hint: 'tell me your idea', label: 'Your message' },
    ' and you can reply to me at ',
    { id: 'email', hint: 'you@email.com', label: 'Your email', after: '.”' },
  ],
}

// Un mensaje largo se escribe más chico, de a escalones para que no tiemble con cada letra.
const messageFit = (length) => [[36, 1], [80, 0.74], [160, 0.54], [300, 0.42]].find(([max]) => length <= max)?.[1] ?? 0.34

/**
 * Un espacio en blanco de la frase. El texto escondido de atrás le da el tamaño: el campo
 * crece con lo que se escribe, y el mensaje además baja de renglón.
 */
function Blank({ part, value, onChange, disabled }) {
  const { id, hint, label } = part
  const long = id === 'message'
  const box = useRef(null)
  const ghost = useRef(null)
  const text = value || hint

  // Nombre y email van en un solo renglón, con el punto que los sigue: si no entran, se achican.
  useLayoutEffect(() => {
    if (long) return undefined
    const fit = () => {
      box.current.style.setProperty('--fit', 1)
      const tail = box.current.nextElementSibling?.offsetWidth ?? 0
      const room = box.current.closest('.phrase').clientWidth - tail - 4
      box.current.style.maxWidth = `${room}px`
      box.current.style.setProperty('--fit', Math.max(0.4, Math.min(1, room / ghost.current.scrollWidth)))
      // Para la vista previa del autocompletado (ver `--preview` en index.css).
      const size = parseFloat(getComputedStyle(box.current).fontSize)
      box.current.style.setProperty('--preview', Math.max(1, (size * 0.5) / 13.333).toFixed(3))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [text, long])

  const Field = long ? 'textarea' : 'input'
  return (
    <span
      ref={box}
      className={`blank ${long ? 'blank--long' : ''}`}
      data-filled={value ? '' : undefined}
      style={long ? { '--fit': messageFit(value.length) } : undefined}
    >
      {/* El carácter invisible del final le da alto al renglón nuevo recién abierto. */}
      <span ref={ghost} aria-hidden className="blank__ghost">
        {long ? `${text}\u200b` : text}
      </span>
      <Field
        id={id}
        name={id}
        {...(long ? { rows: 1 } : { type: id === 'email' ? 'email' : 'text', autoComplete: id })}
        required
        aria-label={label}
        placeholder={hint}
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
    </span>
  )
}

/**
 * Contacto como un mensaje ya empezado, para completar y enviar. Al enviarlo se deshace en
 * partículas.
 */
export default function ContactPhrase({ lang, state, handleSubmit, reset }) {
  const es = lang === 'es'
  const root = useRef(null)
  const canvas = useRef(null)
  const form = useRef(null)
  const sky = useContactSky(root, canvas)
  const [values, setValues] = useState(EMPTY)
  const sent = state.succeeded

  const onChange = useCallback(
    ({ target }) => {
      setValues((now) => ({ ...now, [target.name]: target.value }))
      const origin = canvas.current.getBoundingClientRect()
      const box = target.getBoundingClientRect()
      sky.current?.burst(box.right - origin.left, box.bottom - origin.top - box.height * 0.35)
    },
    [sky]
  )

  useEffect(() => {
    if (!sent || !sky.current) return
    const words = form.current.querySelectorAll('.phrase__word, .blank__ghost')
    sky.current.play(textStream(words, canvas.current.getBoundingClientRect(), sky.current.size()))
  }, [sent, sky])

  const restart = () => {
    setValues(EMPTY)
    reset()
  }

  let index = 0
  const word = (text) => (
    <span key={`w${index}`} className="phrase__word" style={{ '--i': index++ }}>
      {text}
    </span>
  )

  return (
    <div ref={root} className="contact-stage" data-sent={sent ? '' : undefined}>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="contact-frame">
        <span className="section-label">{es ? 'Contacto' : 'Contact'}</span>
        <div className="contact-swap">
          <form ref={form} onSubmit={handleSubmit} inert={sent ? '' : undefined} className="contact-form">
            <Gotcha />
            <h2 className="phrase-lead">
              <span>{es ? '¿Hablamos?' : "Let's talk."}</span>{' '}
              <span>{es ? 'Podés enviarme este mensaje:' : 'You can send me this message:'}</span>
            </h2>
            <div className="phrase-bubble">
              <p className="phrase">
                {phrase[lang].map((part) => {
                  if (typeof part === 'string') {
                    return part.split(/(\s+)/).map((piece) => (piece.trim() ? word(piece) : piece && ' '))
                  }
                  return (
                    <span key={part.id} className="phrase__gap" style={{ '--i': index++ }}>
                      <Blank part={part} value={values[part.id]} onChange={onChange} disabled={sent} />
                      {part.after && word(part.after)}
                    </span>
                  )
                })}
              </p>
              <ContactErrors errors={state.errors} es={es} className="mt-6 text-red-300" />
              <div className="phrase__send" style={{ '--i': index }}>
                <p>
                  {es
                    ? 'Completá los campos en azul y enviá el mensaje.'
                    : 'Fill in the blue fields and send the message.'}
                </p>
                <button type="submit" disabled={state.submitting} className="contact-send">
                  <Send size={18} aria-hidden />
                  {state.submitting ? (es ? 'Enviando…' : 'Sending…') : es ? 'Enviar mensaje' : 'Send message'}
                </button>
              </div>
            </div>
          </form>
          {sent && (
            <ContactSent
              title={es ? '¡Enviado!' : 'Sent!'}
              values={values}
              onReset={restart}
              es={es}
            />
          )}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-5 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <ContactNotice es={es} />
          <ContactNetworks />
        </div>
      </div>
    </div>
  )
}
