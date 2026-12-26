/**
 * Ancho de la franja donde el título todavía son partículas, como fracción del texto. Lo
 * comparten el worker que dibuja los puntos y la máscara CSS que revela las letras: si se
 * desincronizan, queda un hueco entre unas y otros.
 */
export const SPREAD = 0.6

/** Máscara que descubre el texto detrás del frente de partículas. `span` en px. */
export function revealMask(gather, span) {
  if (gather >= 1) return 'none'
  const front = gather * (1 + SPREAD)
  const at = (t) => `${((front - t * SPREAD) * span).toFixed(1)}px`
  return `linear-gradient(90deg, #000 ${at(1)}, transparent ${at(0.6)})`
}
