import { Plus } from 'lucide-react'
import type { Faq } from '../data/faq'

export function FaqList({ items, headingId, title = 'Usein kysyttyä' }: { items: readonly Faq[]; headingId: string; title?: string }) {
  return (
    <section aria-labelledby={headingId} className="on-light bg-hall">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Kysymykset</p>
          <h2 id={headingId} className="display-lg mt-4">
            {title}
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-[1.15rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-9 flex-none place-items-center rounded-full bg-carbon text-signal transition-transform group-open:rotate-45">
                  <Plus aria-hidden="true" className="size-5" strokeWidth={2.6} />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-steel">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
