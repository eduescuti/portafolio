import { RotateCcw } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'
import { ValidationError } from '@formspree/react'
import { profile } from '../data/portfolio'
import { techIcons } from '../lib/techIcons'

const networks = [
  { name: 'Gmail', icon: SiGmail, color: '#EA4335', href: `mailto:${profile.email}`, detail: profile.email },
  {
    name: 'WhatsApp',
    icon: techIcons.Whatsapp,
    color: '#25D366',
    href: `https://wa.me/${profile.phone.replace(/\D/g, '')}`,
    detail: profile.phone,
  },
  { name: 'LinkedIn', icon: FaLinkedin, color: '#1b8dff', href: profile.linkedin, detail: 'Eduardo Escuti' },
  { name: 'GitHub', icon: techIcons.GitHub, color: '#CBD5E1', href: profile.github, detail: '@eduescuti' },
]

/** Las redes como logos sueltos. */
export function ContactNetworks({ className = '' }) {
  return (
    <ul className={`contact-nets ${className}`}>
      {networks.map(({ name, icon: Icon, color, href, detail }, i) => (
        <li key={name} style={{ '--i': i }}>
          <a
            href={href}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            title={detail}
            className="contact-net focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            style={{ '--tc': color }}
          >
            <Icon aria-hidden />
            <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** El aviso de reCAPTCHA es obligatorio: su insignia está oculta (ver index.css). */
export function ContactNotice({ es }) {
  const link = 'text-slate-400 underline decoration-slate-600 underline-offset-2 transition hover:text-white'
  return (
    <p className="text-xs leading-relaxed text-slate-500">
      <a
        href="https://www.google.com/maps/search/?api=1&query=Buenos+Aires,+Argentina"
        target="_blank"
        rel="noopener noreferrer"
        className={link}
      >
        Buenos Aires, Argentina
      </a>
      {es ? ' · Protegido por reCAPTCHA · ' : ' · Protected by reCAPTCHA · '}
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>
        {es ? 'Privacidad' : 'Privacy'}
      </a>
      {' · '}
      <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className={link}>
        {es ? 'Términos' : 'Terms'}
      </a>
    </p>
  )
}

/** Trampa para bots: un campo que nadie ve. */
export function Gotcha() {
  return <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
}

export function ContactErrors({ errors, es, className = '' }) {
  if (!errors) return null
  const fields = [
    ['name', es ? 'Nombre' : 'Name'],
    ['email', 'Email'],
    ['message', es ? 'Mensaje' : 'Message'],
  ]
  return (
    <div role="alert" className={`text-sm font-medium ${className}`}>
      {errors.getFormErrors().length > 0 && (
        <p>
          {es
            ? 'No se pudo enviar. Probá de nuevo o escribime por WhatsApp.'
            : 'It could not be sent. Try again or message me on WhatsApp.'}
        </p>
      )}
      {fields.map(([field, prefix]) => (
        <ValidationError key={field} field={field} prefix={prefix} errors={errors} />
      ))}
    </div>
  )
}

/** Lo que queda en lugar del formulario una vez enviado. */
export function ContactSent({ title, values, onReset, es }) {
  const name = values.name.trim().split(/\s+/)[0]
  return (
    <div role="status" aria-live="polite" className="contact-sent">
      <p className="contact-sent__title gradient-text from-[#7eb0ff]! to-[#d5e6ff]!">{title}</p>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300 lg:text-lg">
        {es ? `Gracias${name && `, ${name}`}. ` : `Thank you${name && `, ${name}`}. `}
        {values.email
          ? es
            ? `Te respondo a ${values.email} lo antes posible.`
            : `I'll reply to ${values.email} as soon as possible.`
          : es
            ? 'Te respondo lo antes posible.'
            : "I'll get back to you as soon as possible."}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-accent/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
      >
        <RotateCcw size={15} aria-hidden />
        {es ? 'Enviar otro mensaje' : 'Send another message'}
      </button>
    </div>
  )
}
