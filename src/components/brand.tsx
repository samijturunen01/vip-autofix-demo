import { asset } from '../core/runtime'

/**
 * The authentic VIP-autofix wordmark, traced from the company's own poster (public/brand).
 * Repeated on every page, so it is a cached <img> of an SVG file, not inline SVG.
 */
export function Wordmark({ className, tone = 'signal', alt = 'VIP-autofix' }: { className?: string; tone?: 'signal' | 'black'; alt?: string }) {
  const file = tone === 'signal' ? 'brand/vip-autofix-wordmark.svg' : 'brand/vip-autofix-wordmark-black.svg'
  return <img src={asset(file)} alt={alt} width={3090} height={732} className={className} decoding="async" />
}

/** The yellow plate the company fits on finished cars: "AMMATTITAIDOLLA / VIP-autofix". */
export function PlateBadge({ className = '', top = 'AMMATTITAIDOLLA' }: { className?: string; top?: string }) {
  return (
    <span className={`plate ${className}`} aria-hidden="true">
      <span className="plate-top">{top}</span>
      <Wordmark tone="black" alt="" className="h-[1.05em] w-auto" />
    </span>
  )
}
