/**
 * reCAPTCHA v3 bajo demanda.
 *
 * Antes lo cargaba un provider que envolvía toda la app: ~360 kB de JS de Google que se
 * ejecutaban en plena entrada del Hero y congelaban la animación en equipos lentos, para
 * un formulario que está al final de la página. Ahora lo pide Contact cuando el visitante
 * se acerca, y si alguien llega a enviar antes de que termine, el envío espera el token.
 */
const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY
const SRC = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`
// Tope de espera: sin esto, una red que deja el script colgado dejaría el formulario en
// "Enviando..." para siempre.
const TIMEOUT_MS = 10000

let loading = null

/** Carga el script una sola vez. Si falla, el próximo llamado vuelve a intentar. */
export function loadRecaptcha() {
  if (!SITE_KEY) return Promise.reject(new Error('Falta VITE_RECAPTCHA_SITE_KEY'))
  if (loading) return loading

  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SRC
    script.async = true
    script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha))
    script.onerror = () => {
      script.remove()
      loading = null
      reject(new Error('No se pudo cargar reCAPTCHA'))
    }
    document.head.appendChild(script)
  })
  return loading
}

/**
 * Token para adjuntar al envío. Devuelve `undefined` si reCAPTCHA no está disponible (un
 * bloqueador, por ejemplo): el formulario se envía igual sin el campo y es Formspree quien
 * decide, que es lo mismo que pasaba con el provider.
 */
export async function getRecaptchaToken() {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('reCAPTCHA tardó demasiado')), TIMEOUT_MS)
  })
  try {
    return await Promise.race([
      loadRecaptcha().then((grecaptcha) => grecaptcha.execute(SITE_KEY, { action: 'contact' })),
      timeout,
    ])
  } catch {
    return undefined
  } finally {
    clearTimeout(timer)
  }
}
