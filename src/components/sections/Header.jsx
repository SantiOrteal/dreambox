import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Logo from '../Logo'
import LangSwitch from '../LangSwitch'
import ServicesMenu from './ServicesMenu'
import { serviceIcons } from '../services/serviceIcons'
import { useT } from '../../i18n'

// Barra fina a todo el ancho, como apple.com: material translúcido y una línea inferior.
// page: página actual; fuera de la principal, los enlaces a secciones llevan a la página de inicio.
export default function Header({ page = 'home' }) {
  const t = useT()
  const link = (href) => (page !== 'home' && href.startsWith('#') ? t.paths.home + href : href)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="material fixed inset-x-0 top-0 z-50 border-b border-black/8">
      <div className="wrap flex h-12 items-center justify-between">
        <Logo animated href={page === 'home' ? '#inicio' : t.paths.home} />

        <nav aria-label={t.header.mainNav} className="hidden items-center gap-7 lg:flex">
          {t.nav.map((item) =>
            item.menu ? (
              <ServicesMenu key={item.href} label={item.label} href={link(item.href)} current={page} />
            ) : (
              <a key={item.href} href={link(item.href)} className="py-3 text-[13px] text-ink/80 transition-colors hover:text-ink">
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1">
          <LangSwitch page={page} className="mr-1" />
          <a href="#contacto" className="btn-primary hit hidden px-3.5 py-1.5 text-[13px] sm:inline-flex">
            {t.common.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 grid h-11 w-11 place-items-center text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-movil"
            aria-label={t.header.mobileNav}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.45 }}
            className="overflow-hidden bg-white lg:hidden"
          >
            {/* Con la lista de servicios puede no caber en celulares chicos: se desplaza */}
            <div className="wrap h-full overflow-y-auto overscroll-contain pb-24 pt-6">
              {t.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                >
                  <a href={link(item.href)} onClick={() => setOpen(false)} className="block py-2.5 text-[28px] font-semibold tracking-tight text-ink">
                    {item.label}
                  </a>
                  {/* Debajo de "Servicios", la página de cada servicio */}
                  {item.menu && (
                    <ul className="mb-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      {t.servicePages.pages.map((p) => {
                        const Icon = serviceIcons[p.icon]
                        return (
                          <li key={p.id}>
                            <a
                              href={p.path}
                              onClick={() => setOpen(false)}
                              aria-current={p.id === page ? 'page' : undefined}
                              className="flex items-center gap-2 py-1.5 text-[15px] leading-snug text-ink-muted active:text-ink"
                            >
                              <Icon className="h-4 w-4 shrink-0 text-brand" />
                              {p.name}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </motion.div>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)} className="btn-primary mt-8 w-full py-3">
                {t.common.cta}
              </a>
              <LangSwitch page={page} variant="full" className="mt-6" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
