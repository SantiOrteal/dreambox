import { ArrowRight, Play } from 'lucide-react'
import { useT } from '../../i18n'
import { preselectService } from '../../lib/contactIntent'
import Rich from '../manufacturing/Rich'

// Pestaña de manufactura: presenta la plataforma y lleva a su página (pages/Manufacturing.jsx), donde está el video.
// Aquí solo se muestra la portada del video como enlace: la portada no descarga el video.
export default function ManufacturingPanel() {
  const t = useT()
  const m = t.manufacturing
  return (
    <div>
      <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[17px] font-semibold text-brand">{m.eyebrow}</p>
          <h3 className="mt-3 text-[30px] font-semibold leading-[1.08] tracking-[-0.025em] text-ink md:text-[40px]">{m.title}</h3>
        </div>
        <div>
          <p className="text-[19px] leading-[1.45] text-ink-muted">
            <Rich text={m.body} />
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contacto" onClick={() => preselectService('manufactura')} className="btn-primary gap-2 px-6 py-3 text-[17px]">
              {m.cta} <ArrowRight className="h-4 w-4" />
            </a>
            <a href={t.paths.manufacturing} className="btn-secondary px-6 py-3 text-[17px]">
              {m.more}
            </a>
          </div>
        </div>
      </div>

      <a
        href={`${t.paths.manufacturing}#video`}
        className="group relative mt-10 block aspect-4/5 overflow-hidden rounded-[24px] bg-navy-deep sm:aspect-21/9 md:mt-12"
      >
        <picture>
          <source media="(min-width: 640px)" srcSet={`/media/manufactura-${m.video.lang}-wide-poster.webp`} />
          <img
            src={`/media/manufactura-${m.video.lang}-tall-poster.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          />
        </picture>
        <span className="absolute inset-0 bg-navy-deep/40 transition-colors duration-150 group-hover:bg-navy-deep/25" />
        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-brand py-3.5 pl-5 pr-6 text-[17px] font-medium text-white shadow-[0_12px_32px_-8px_rgba(11,26,63,0.6)] transition-[scale,background-color] duration-150 group-hover:bg-brand-hover group-active:scale-[0.97]">
          <Play className="h-5 w-5 fill-current" />
          {m.video.play}
        </span>
      </a>
    </div>
  )
}
