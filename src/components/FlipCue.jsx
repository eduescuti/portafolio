import { m } from 'framer-motion'
import { RotateCw } from 'lucide-react'

/** La indicación de que la carta abierta se da vuelta: una línea de texto, arriba de ella. */
export default function FlipCue({ label, cardTop }) {
  return (
    <m.p
      aria-hidden
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      // Sin esperar en la salida: demoraría el cierre de la carta.
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ delay: 0.45, duration: 0.4 }}
      className="flip-cue"
      style={{ top: cardTop }}
    >
      <RotateCw className="flip-cue__icon" strokeWidth={2.5} />
      {label}
    </m.p>
  )
}
