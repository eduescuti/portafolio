/**
 * Puente entre DeferredSections y quien necesite las secciones montadas YA (la navegación
 * por ancla). Vive aparte para que scrollTo.js no dependa de un componente.
 */
let mountAll = null

export function registerDeferredMount(fn) {
  mountAll = fn
  return () => {
    if (mountAll === fn) mountAll = null
  }
}

/** Monta en el acto lo que falte. Al volver, el DOM ya está completo y se puede medir. */
export function mountDeferredNow() {
  mountAll?.()
}
