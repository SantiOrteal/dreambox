import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { CircleAlert } from 'lucide-react'
import Reveal from '../Reveal'

// Sección "¿Te suenan estas situaciones?" de una página de servicio.
// Cada situación entra como una tarjeta desde la derecha, una tras otra, con su aviso que "suena" al llegar.
// Después, el aviso pasa de una tarjeta a otra en bucle mientras la sección se ve.
const STAGGER = 0.09
const CYCLE_MS = 2600

export default function ServiceProblems({ title, problems }) {
  const list = useRef(null)
  const inView = useInView(list, { once: true, amount: 0.3 })
  const visible = useInView(list, { amount: 0.2 })
  const reduce = useReducedMotion()
  const [current, setCurrent] = useState(-1)
  const lit = inView || reduce

  useEffect(() => {
    if (!inView || !visible || reduce) return
    let timer
    const start = setTimeout(() => {
      setCurrent(0)
      timer = setInterval(() => setCurrent((c) => (c + 1) % problems.length), CYCLE_MS)
    }, (0.6 + problems.length * STAGGER) * 1000)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [inView, visible, reduce, problems.length])

  return (
    <section className="bg-paper/60 py-16 md:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* En escritorio el titular queda fijo en su lugar, centrado a la altura de la lista */}
        <div className="lg:self-center">
          <Reveal as="h2" className="headline">
            {title}
          </Reveal>
        </div>
        <ul ref={list} className="space-y-3">
          {problems.map((problem, i) => {
            const on = current === i
            return (
              <motion.li
                key={problem}
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateX(28px)' }}
                animate={lit ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
                transition={reduce ? { duration: 0.3 } : { type: 'spring', duration: 0.6, bounce: 0.15, delay: i * STAGGER }}
                className={`flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 ring-1 transition-shadow duration-500 sm:px-5 sm:py-4 ${
                  on ? 'shadow-[0_12px_32px_-16px_rgba(178,106,0,0.45)] ring-[#f5c98a]' : 'shadow-[0_1px_2px_rgba(11,26,63,0.04)] ring-black/5'
                }`}
              >
                <span aria-hidden="true" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fff4e5] text-[#b26a00]">
                  {/* El aviso aparece con un pequeño salto al llegar la tarjeta */}
                  <motion.span
                    className="grid place-items-center"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'scale(0.6) rotate(-20deg)' }}
                    animate={lit ? { opacity: 1, transform: 'scale(1) rotate(0deg)' } : undefined}
                    transition={reduce ? { duration: 0.3 } : { type: 'spring', duration: 0.5, bounce: 0.4, delay: i * STAGGER + 0.25 }}
                  >
                    <CircleAlert className="h-5 w-5" />
                  </motion.span>
                  {/* Onda que sale del aviso: al entrar y cuando le toca en el bucle */}
                  <motion.span
                    key={on ? 'on' : 'off'}
                    className="absolute inset-0 rounded-xl ring-2 ring-[#f0a73a]"
                    initial={{ opacity: 0, transform: 'scale(1)' }}
                    animate={on ? { opacity: [0.9, 0], transform: ['scale(1)', 'scale(1.45)'] } : { opacity: 0 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  />
                </span>
                <span className="text-[17px] leading-[1.4] text-ink sm:text-[18px]">{problem}</span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
