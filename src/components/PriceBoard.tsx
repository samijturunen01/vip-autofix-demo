import type { ReactNode } from 'react'
import { prices, type PriceRow } from '../data/company'
import { Wordmark } from './brand'

function Rows({ rows, from }: { rows: readonly PriceRow[]; from: boolean }) {
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.name + (r.note ?? '')} className="flex items-end text-[1.05rem] leading-tight sm:text-[1.15rem]">
          <span className="min-w-0">
            <span className="font-extrabold uppercase [font-variation-settings:'wdth'_84]">{r.name}</span>
            {r.note ? <span className="block text-[0.95rem] font-semibold text-mist normal-case sm:inline sm:pl-2">{r.note}</span> : null}
          </span>
          <span aria-hidden="true" className="leader" />
          <span className="font-display text-[1.7rem] leading-none whitespace-nowrap text-signal sm:text-[2rem]">
            {from ? <span className="mr-1 font-sans text-[0.9rem] font-bold text-mist">alk.</span> : null}
            {r.price}
          </span>
        </li>
      ))}
    </ul>
  )
}

function Group({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="border-b-2 border-signal pb-2 text-[0.85rem] font-extrabold tracking-[0.18em] text-mist uppercase [font-variation-settings:'wdth'_80]">{title}</h3>
      {sub ? <p className="mt-2 text-[0.95rem] text-mist">{sub}</p> : null}
      <div className="mt-4">{children}</div>
    </div>
  )
}

/**
 * The price list designed like the company's own black-and-yellow sign on the hall wall:
 * the wordmark on top, dotted leaders, big condensed prices.
 */
export function PriceBoard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-carbon p-6 text-foam shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] ring-1 ring-ash sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ash pb-6">
        <Wordmark alt="VIP-autofix" className="h-10 w-auto sm:h-12" />
        <p className="text-[0.82rem] font-extrabold tracking-[0.16em] text-mist uppercase [font-variation-settings:'wdth'_80]">Hinnasto · alkaen-hinnat</p>
      </div>
      <div className={`mt-8 grid gap-10 ${compact ? '' : 'lg:grid-cols-2 lg:gap-14'}`}>
        <Group title="Pesut">
          <Rows rows={prices.washes} from />
        </Group>
        <div className="space-y-10">
          <Group title="Pesu + vahaus" sub="Pesu sisältä ja ulkoa sekä vahaus">
            <Rows rows={prices.wax} from />
          </Group>
          <Group title="Pesu + Ceramic-pinnoite" sub="Pesu sisältä ja ulkoa sekä Ceramic-pinnoite">
            <Rows rows={prices.ceramic} from />
          </Group>
        </div>
      </div>
      <p className="mt-8 border-t border-ash pt-5 text-[0.95rem] text-mist">
        Kaikki hinnat ovat alkaen-hintoja. Kerro auton merkki ja malli, niin saat hinnan juuri sinun autollesi.
      </p>
    </div>
  )
}
