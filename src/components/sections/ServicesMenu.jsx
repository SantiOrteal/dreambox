import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useT } from '../../i18n'
import { serviceIcons } from '../services/serviceIcons'

// Menú "Servicios" de la barra en escritorio: se abre al pasar el mouse o al hacer clic y lista la página de cada servicio.
// href: a dónde lleva "Ver todos los servicios" (la sección de la portada).
export default function ServicesMenu({ label, href, current }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => !root.current?.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  // Un pequeño margen al salir, para que el mouse pueda bajar del botón al panel sin que se cierre.
  const hover = (next) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    if (next) setOpen(true)
    else closeTimer.current = setTimeout(() => setOpen(false), 120)
  }

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => !root.current.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        // Con mouse ya se abrió al pasar encima: el clic no debe cerrarlo. Con teclado o dedo, el clic abre y cierra.
        onClick={(e) => setOpen((o) => (e.nativeEvent.pointerType === 'mouse' ? true : !o))}
        aria-expanded={open}
        aria-controls="menu-servicios"
        className="flex items-center gap-1 py-3 text-[13px] text-ink/80 transition-colors hover:text-ink"
      >
        {label}
        <ChevronDown className={`h-3 w-3 transition-transform duration-200 ease-out ${open ? 'rotate-180' : ''}`} strokeWidth={2} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-servicios"
            initial={{ opacity: 0, transform: 'translateY(-6px) scale(0.98)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(-6px) scale(0.98)' }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="absolute -left-4 top-full z-10 w-[520px] origin-top-left pt-2"
          >
            <div className="rounded-[22px] bg-white p-2 shadow-[0_1px_2px_rgba(11,26,63,0.06),0_24px_48px_-16px_rgba(11,26,63,0.28)] ring-1 ring-black/6">
              <ul className="grid grid-cols-2 gap-1">
                {t.servicePages.pages.map((p) => {
                  const Icon = serviceIcons[p.icon]
                  const here = p.id === current
                  return (
                    <li key={p.id}>
                      <a
                        href={p.path}
                        aria-current={here ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className={`group flex items-center gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-paper ${here ? 'bg-paper' : ''}`}
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-150 group-hover:bg-brand group-hover:text-white">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="text-[14px] font-medium leading-snug text-ink">{p.name}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-between rounded-2xl px-4 py-3 text-[13px] font-medium text-brand transition-colors duration-150 hover:bg-brand-soft"
              >
                {t.header.allServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
