import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { work, workCategories, type WorkCategory } from '../data/company'

const shapeClass = { wide: 'aspect-[4/3]', tall: 'aspect-[3/4]', square: 'aspect-square' } as const

/**
 * Filterable gallery of the company's own photos with an accessible full-screen viewer
 * (native <dialog>: focus trap, Escape closes, focus returns to the opened photo).
 */
export function WorkGallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<WorkCategory | 'kaikki'>('kaikki')
  const items = work.filter((w) => filter === 'kaikki' || w.category === filter).slice(0, limit)
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const step = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length))
  const current = open !== null ? items[open] : null

  return (
    <div>
      {limit ? null : (
        <div role="group" aria-label="Suodata kuvia" className="flex flex-wrap gap-2">
          {workCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className="min-h-11 rounded-full border-2 border-carbon px-4 font-bold transition-colors hover:bg-carbon/10 aria-pressed:bg-carbon aria-pressed:text-signal"
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <ul className={`columns-1 gap-4 min-[520px]:columns-2 lg:columns-3 ${limit ? '' : 'mt-8'}`}>
        {items.map((w, i) => (
          <li key={w.image} className="mb-4 break-inside-avoid">
            <button
              type="button"
              className={`photo-frame zoom-on-hover group block w-full text-left ${shapeClass[w.shape]}`}
              onClick={(e) => {
                opener.current = e.currentTarget
                setOpen(i)
              }}
              aria-label={`Avaa kuva: ${w.title}`}
            >
              <ResponsiveImage name={w.image} alt={w.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 30vw, (min-width: 520px) calc(50vw - 3rem), calc(100vw - 2.5rem)" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 to-transparent px-4 pt-10 pb-3 text-[0.95rem] font-bold text-foam">{w.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current ? current.title : 'Kuva'}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-night/92"
        onClose={() => {
          setOpen(null)
          opener.current?.focus()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {current ? (
          <figure className="flex h-[100dvh] w-[100vw] flex-col items-center justify-center gap-3 p-4 sm:p-8">
            <div className="relative min-h-0 w-full flex-1">
              <ResponsiveImage name={current.image} alt={current.alt} sizes="100vw" className="absolute inset-0 flex items-center justify-center" imgClassName="max-h-full max-w-full rounded-lg object-contain" />
            </div>
            <figcaption className="text-center font-bold text-foam">
              {current.title} <span className="font-normal text-mist">· {open! + 1}/{items.length}</span>
            </figcaption>
            <div className="flex gap-3">
              <button type="button" onClick={() => step(-1)} className="btn btn-line btn-sm text-foam" aria-label="Edellinen kuva">
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => setOpen(null)} className="btn btn-signal btn-sm">
                <X aria-hidden="true" className="size-5" /> Sulje
              </button>
              <button type="button" onClick={() => step(1)} className="btn btn-line btn-sm text-foam" aria-label="Seuraava kuva">
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </figure>
        ) : null}
      </dialog>
    </div>
  )
}
