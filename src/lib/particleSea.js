import { canDrawInWorker, connectScene } from './heroScene'

/**
 * Mar de partículas detrás del contenido del Hero: ondula solo, se abre bajo el cursor y le
 * quedan ondas al pasar o tocar. Devuelve `null` si el navegador no puede dibujarlo: ahí el
 * Hero queda como siempre. Las opciones son las de `connectScene`.
 */
export function createParticleSea(canvas, options) {
  if (!canDrawInWorker(canvas)) return null
  const worker = new Worker(new URL('./particleSea.worker.js', import.meta.url), { type: 'module' })
  return connectScene(canvas, worker, options)
}
