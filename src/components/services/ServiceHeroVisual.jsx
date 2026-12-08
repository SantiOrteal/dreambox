import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { scenes } from './ServiceScenes'

// Escenario animado del banner de cada página de servicio: la misma mini escena de la portada,
// sobre un fondo con luces que se mueven despacio. La escena se repite cada cierto tiempo mientras se ve.
const REPLAY_MS = 9000

export default function ServiceHeroVisual({ id, Icon }) {
  const { Scene, bg } = scenes[id]
  const box = useRef(null)
  const inView = useInView(box, { amount: 0.4 })
  const reduce = useReducedMotion()
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const timer = setInterval(() => setRound((r) => r + 1), REPLAY_MS)
    return () => clearInterval(timer)
  }, [inView, reduce])

  return (
    <motion.div
      ref={box}
      aria-hidden="true"
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(24px) scale(0.97)' }}
      animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
      transition={{ type: 'spring', duration: 0.8, bounce: 0.15, delay: 0.15 }}
      className={`relative isolate h-[380px] overflow-hidden rounded-[32px] bg-linear-to-br/srgb ring-1 ring-black/5 sm:h-[440px] lg:h-[500px] ${bg}`}
    >
      {/* Luces de fondo: dos manchas de color que se desplazan en bucle */}
      <span className="absolute -left-1/4 -top-1/4 -z-10 h-3/4 w-3/4 animate-drift rounded-full bg-brand/18 blur-3xl" />
      <span className="absolute -bottom-1/4 -right-1/4 -z-10 h-3/4 w-3/4 animate-drift rounded-full bg-[#7b5cff]/16 blur-3xl [animation-delay:-9s]" />
      {/* Cuadrícula de puntos que se desvanece hacia los bordes */}
      <span className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(11,26,63,0.12)_1px,transparent_1px)] bg-size-[22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />

      {/* Ícono del servicio flotando en una esquina */}
      <span className="absolute left-6 top-6 grid h-12 w-12 animate-float place-items-center rounded-2xl bg-white text-brand shadow-[0_12px_32px_-12px_rgba(11,26,63,0.35)]">
        <Icon className="h-6 w-6" />
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={round}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } }}
          className="absolute inset-0 grid place-items-center px-8 pb-10 pt-16"
        >
          <Scene />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
