'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { PROMO, promoActive } from '@/lib/pricing'
import SnowCanvas from './SnowCanvas'
import { ChristmasTree, Santa, SnowHill } from './ChristmasArt'

// Festive sale section: night sky, moon, tree, Father Christmas and falling snow.
export default function PromoPanel({ withButton = false }: { withButton?: boolean }) {
  const [paused, setPaused] = useState(false)
  if (!promoActive()) return null
  const daysLeft = Math.max(1, Math.ceil((PROMO.endsAt - Date.now()) / 86_400_000))

  return (
    <section aria-label={`${PROMO.name} sale`} className="no-print relative overflow-hidden bg-pd-oxblood">
      <SnowCanvas paused={paused} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 grid gap-8 lg:grid-cols-[1fr_1.1fr] items-center">
        <div className="relative z-10">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-pd-cream mb-5">Merry Christmas &amp; Happy New Year</p>
          <p className="font-display font-light text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-pd-cream leading-none mb-3">
            {PROMO.percent}% off
          </p>
          <p className="font-display font-light text-3xl sm:text-4xl tracking-tighter text-white mb-5">every plan</p>
          <p className="text-white leading-relaxed max-w-md mb-6">
            Father Christmas brought your digital team early. Every subscription plan, monthly, quarterly or yearly, is 25% off until {PROMO.endLabel}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {withButton && <Button href="/subscriptions/" size="lg">See the plans</Button>}
            <p suppressHydrationWarning className="font-mono text-[12px] uppercase tracking-[0.1em] text-pd-cream">
              {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
            </p>
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[380px]" aria-hidden="false">
          <div className="absolute right-[6%] top-0 h-40 w-40 sm:h-56 sm:w-56 rounded-full bg-pd-cream opacity-90" />
          <ChristmasTree className="absolute left-0 bottom-0 h-[86%] w-auto" />
          <Santa className="absolute right-0 bottom-0 h-[96%] w-auto" />
        </div>
      </div>

      <SnowHill className="absolute bottom-0 left-0 h-14 sm:h-20 w-full" />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute bottom-2 right-4 z-10 text-xs text-pd-muted underline underline-offset-4 hover:text-pd-ink"
      >
        {paused ? 'Play snow' : 'Pause snow'}
      </button>
    </section>
  )
}
