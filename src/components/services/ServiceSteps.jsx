import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import Reveal from '../Reveal'

// Sección "Cómo trabajamos" de una página de servicio, sobre azul marino.
// Al entrar en pantalla los pasos se encienden uno tras otro y una línea los va uniendo
// (vertical en celular, horizontal en escritorio). Después, un brillo recorre los pasos en bucle.
const EASE = [0.23, 1, 0.32, 1]
const STEP = 0.45 // segundos entre un paso y el siguiente al encenderse
const CYCLE_MS = 2400 // cada cuánto pasa el brillo al siguiente paso

export default function ServiceSteps({ title, steps }) {
  const list = useRef(null)
  const inView = useInView(list, { once: true, amount: 0.35 })
  const visible = useInView(list, { amount: 0.2 })
  const reduce = useReducedMotion()
  const [current, setCurrent] = useState(-1)

  // El brillo empieza cuando terminó la secuencia de encendido y solo corre mientras la sección se ve.
  useEffect(() => {
    if (!inView || !visible || reduce) return
    let timer
    const start = setTimeout(() => {
      setCurrent(0)
      timer = setInterval(() => setCurrent((c) => (c + 1) % steps.length), CYCLE_MS)
    }, (0.3 + steps.length * STEP) * 1000)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [inView, visible, reduce, steps.length])

  const at = (i) => 0.3 + i * STEP

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-16 text-white md:py-24">
      {/* Luces de fondo que se desplazan despacio y una cuadrícula de puntos tenue */}
      <span aria-hidden="true" className="absolute -left-1/4 -top-1/2 -z-10 h-full w-3/4 animate-drift rounded-full bg-brand/25 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-1/2 -right-1/4 -z-10 h-full w-3/4 animate-drift rounded-full bg-[#7b5cff]/20 blur-3xl [animation-delay:-9s]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[24px_24px] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />

      <div className="wrap">
        <Reveal as="h2" className="headline max-w-[20ch]">
          {title}
        </Reveal>
        <ol ref={list} className={`mt-12 grid gap-8 sm:grid-cols-2 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {steps.map((step, i) => {
            const last = i === steps.length - 1
            const lit = inView || reduce
            return (
              <li key={step.title} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 sm:block">
                {/* Línea hacia el siguiente paso: vertical en celular, horizontal en escritorio */}
                {!last && (
                  <>
                    <span aria-hidden="true" className="absolute bottom-[-2rem] left-[21.5px] top-12 w-px bg-white/12 sm:hidden">
                      <motion.span
                        className="absolute inset-0 origin-top bg-brand-light"
                        initial={{ transform: 'scaleY(0)' }}
                        animate={lit ? { transform: 'scaleY(1)' } : undefined}
                        transition={{ duration: reduce ? 0 : STEP, ease: EASE, delay: reduce ? 0 : at(i) + 0.1 }}
                      />
                    </span>
                    <span aria-hidden="true" className="absolute -right-6 left-14 top-[21.5px] hidden h-px bg-white/12 lg:block">
                      <motion.span
                        className="absolute inset-0 origin-left bg-brand-light"
                        initial={{ transform: 'scaleX(0)' }}
                        animate={lit ? { transform: 'scaleX(1)' } : undefined}
                        transition={{ duration: reduce ? 0 : STEP, ease: EASE, delay: reduce ? 0 : at(i) + 0.1 }}
                      />
                    </span>
                  </>
                )}

                {/* Número del paso: se enciende en su turno y brilla cuando le toca en el bucle */}
                <motion.span
                  className="relative grid h-11 w-11 place-items-center rounded-full text-[15px] font-semibold tabular-nums ring-1 ring-inset"
                  initial={{ backgroundColor: 'rgba(255,255,255,0)', color: 'rgba(255,255,255,0.55)', '--tw-ring-color': 'rgba(255,255,255,0.2)' }}
                  animate={
                    lit
                      ? { backgroundColor: 'rgba(47,91,234,1)', color: 'rgba(255,255,255,1)', '--tw-ring-color': 'rgba(79,124,255,1)' }
                      : undefined
                  }
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE, delay: reduce ? 0 : at(i) }}
                >
                  {String(i + 1).padStart(2, '0')}
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full ring-2 ring-brand-light/60"
                    initial={{ opacity: 0, transform: 'scale(0.85)' }}
                    animate={current === i ? { opacity: [0, 1, 0], transform: ['scale(0.85)', 'scale(1.15)', 'scale(1.3)'] } : { opacity: 0 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                  />
                </motion.span>

                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(10px)' }}
                  animate={lit ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                  transition={{ duration: 0.5, ease: EASE, delay: reduce ? 0 : at(i) + 0.05 }}
                  className="sm:mt-5"
                >
                  <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.01em]">{step.title}</h3>
                  <p
                    className={`mt-2 text-[16px] leading-normal transition-colors duration-500 ${current === i ? 'text-white/90' : 'text-white/70'}`}
                  >
                    {step.body}
                  </p>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
