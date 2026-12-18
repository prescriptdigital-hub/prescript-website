'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PROMO, promoActive } from '@/lib/pricing'
import SnowCanvas from './SnowCanvas'

const HIDDEN = ['/admin', '/company-profile', '/track', '/onboarding', '/pay']

export default function PromoBar() {
  const pathname = usePathname() ?? '/'
  if (!promoActive() || HIDDEN.some((p) => pathname.startsWith(p))) return null

  return (
    <div className="no-print relative overflow-hidden bg-pd-oxblood">
      <SnowCanvas density={0.8} />
      <Link
        href="/subscriptions/"
        className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-sm text-white hover:text-pd-cream"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-pd-cream">{PROMO.name} sale</span>
        <span>
          <strong className="font-semibold">{PROMO.percent}% off every plan</strong> until {PROMO.endLabel}.{' '}
          <span className="underline underline-offset-4">See plans</span>
        </span>
      </Link>
    </div>
  )
}
