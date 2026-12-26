import { useEffect, useRef } from 'react'
import { useForm } from '@formspree/react'
import { useLanguage } from '../context/LanguageContext'
import { getRecaptchaToken, loadRecaptcha } from '../lib/recaptcha'
import { OUT_OF_VIEW } from '../lib/usePauseAway'
import ContactPhrase from './ContactPhrase'

const FORM_ID = 'mwvjlgzq'
// Quieto en Contacto durante este rato: recién ahí se pide reCAPTCHA.
const SETTLED_MS = 900

export default function Contact() {
  const { lang } = useLanguage()
  const sectionRef = useRef(null)
  const [state, handleSubmit, reset] = useForm(FORM_ID, {
    data: { 'g-recaptcha-response': getRecaptchaToken },
  })

  // El script de reCAPTCHA traba la página mientras arranca (medio segundo en un teléfono
  // lento): se pide con la sección a la vista y el scroll quieto, o al tocar el mensaje. Si
  // falla acá no pasa nada: el envío vuelve a intentarlo.
  useEffect(() => {
    const section = sectionRef.current
    let timer
    const wait = () => {
      clearTimeout(timer)
      timer = setTimeout(load, SETTLED_MS)
    }
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer)
      window.removeEventListener('scroll', wait)
      if (!entry.isIntersecting) return
      window.addEventListener('scroll', wait, { passive: true })
      wait()
    }, OUT_OF_VIEW)
    const stop = () => {
      clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('scroll', wait)
      section.removeEventListener('focusin', load)
    }
    function load() {
      stop()
      loadRecaptcha().catch(() => {})
    }
    observer.observe(section)
    section.addEventListener('focusin', load)
    return stop
  }, [])

  // En el teléfono la flecha de volver arriba tapa las redes y el botón: se esconde mientras
  // Contacto ocupa la pantalla, y vuelve con el pie de página.
  useEffect(() => {
    const section = sectionRef.current
    const footer = document.querySelector('footer')
    const seen = new Map()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => seen.set(entry.target, entry))
      const covers = (seen.get(section)?.intersectionRect.height ?? 0) > window.innerHeight * 0.75
      document.documentElement.toggleAttribute(
        'data-contact-pinned',
        covers && !seen.get(footer)?.isIntersecting
      )
    }, { threshold: [0, 0.2, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] })
    observer.observe(section)
    if (footer) observer.observe(footer)
    return () => {
      observer.disconnect()
      document.documentElement.removeAttribute('data-contact-pinned')
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-landing="top"
      className="relative overflow-hidden"
    >
      <ContactPhrase lang={lang} state={state} handleSubmit={handleSubmit} reset={reset} />
    </section>
  )
}
