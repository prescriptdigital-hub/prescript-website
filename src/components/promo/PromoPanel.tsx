'use client'

import { PROMO, promoActive } from '@/lib/pricing'
import Snow from './Snow'

export default function PromoPanel() {
  if (!promoActive()) return null
  const daysLeft = Math.max(1, Math.ceil((PROMO.endsAt - Date.now()) / 86_400_000))

  return (
    <section aria-label={`${PROMO.name} sale`} className="relative overflow-hidden bg-pd-oxblood px-6 py-10 sm:px-10 mb-10">
      <Snow count={70} fall={460} />
      <div className="relative max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-pd-cream mb-4">{PROMO.name} sale</p>
        <p className="font-display font-light text-4xl sm:text-5xl tracking-tighter text-pd-cream leading-tight mb-4">
          {PROMO.percent}% off every plan
        </p>
        <p className="text-white leading-relaxed mb-5">
          Every subscription plan, paid monthly, quarterly or yearly. Prices below already include the discount. Pay by {PROMO.endLabel} to lock it in.
        </p>
        <p suppressHydrationWarning className="font-mono text-[12px] uppercase tracking-[0.1em] text-pd-cream">
          {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
        </p>
      </div>
    </section>
  )
}
