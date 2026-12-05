import { CallButton, WhatsAppLink } from '../components/ui'

/**
 * Thumb-reach contact bar on phones (hidden from 1024 px up, where the header carries the phone
 * number). The footer reserves its height, so it never covers content.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ash bg-carbon px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-[1.4fr_1fr] gap-3">
        <CallButton location="mobile_bar" className="btn btn-signal btn-sm w-full px-3 whitespace-nowrap" label="Soita ja varaa" />
        <WhatsAppLink location="mobile_bar" className="btn btn-line btn-sm w-full px-3 text-foam" />
      </div>
    </div>
  )
}
