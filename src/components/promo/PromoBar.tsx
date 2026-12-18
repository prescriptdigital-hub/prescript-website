'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PROMO, promoActive } from '@/lib/pricing'
import SnowCanvas from './SnowCanvas'
import { Santa } from './ChristmasArt'

const HIDDEN = ['/admin', '/company-profile', '/track', '/onboarding', '/pay']

// Holiday closure notice shows until the office reopens after New Year (6 January, Lagos).
const HOLIDAY_ENDS = Date.parse('2027-01-05T23:00:00Z')

const HOLIDAY_NOTICE =
  'We will be closed December 24th–25th for Christmas and will reopen on December 29th. We will also be closed January 1st–5th for the New Year and resume normal business hours 10am–6pm EST afterwards. We wish all of our clients a very Merry Christmas and a Happy New Year! Thank you for being a part of the Prescript Digital family!'

function Star() {
  return <span aria-hidden="true" className="mx-6 text-pd-cream">✦</span>
}

function Message({ holiday, sale }: { holiday: boolean; sale: boolean }) {
  return (
    <span className="flex shrink-0 items-center whitespace-nowrap pr-6">
      {holiday && (
        <>
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.1em] text-pd-cream">Holiday announcement:</span>
          <span>{HOLIDAY_NOTICE}</span>
          <Star />
        </>
      )}
      {sale && (
        <>
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.1em] text-pd-cream">{PROMO.name} sale:</span>
          <Link href="/subscriptions/" className="hover:text-pd-cream">
            <strong className="font-semibold">{PROMO.percent}% off every plan</strong> until {PROMO.endLabel}.{' '}
            <span className="underline underline-offset-4">See plans</span>
          </Link>
          <Star />
        </>
      )}
    </span>
  )
}

export default function PromoBar() {
  const pathname = usePathname() ?? '/'
  const holiday = Date.now() < HOLIDAY_ENDS
  const sale = promoActive()
  if ((!holiday && !sale) || HIDDEN.some((p) => pathname.startsWith(p))) return null

  return (
    <div className="no-print relative overflow-hidden bg-pd-oxblood text-sm text-white" role="region" aria-label="Holiday announcement">
      <SnowCanvas density={0.9} />

      {/* Screen readers get the notice once, not the scrolling copies */}
      <p className="sr-only">
        {holiday && <>Holiday announcement: {HOLIDAY_NOTICE} </>}
        {sale && <>{PROMO.name} sale: {PROMO.percent}% off every plan until {PROMO.endLabel}.</>}
      </p>

      <div className="relative flex items-center" aria-hidden="true">
        {/* Father Christmas waves from the left edge */}
        <div className="relative z-10 flex h-12 shrink-0 items-end bg-pd-oxblood pl-2 pr-1 sm:pl-4">
          <Santa className="h-11 w-auto" />
        </div>
        <div className="pd-marquee-mask relative min-w-0 flex-1 overflow-hidden py-3">
          <div className="pd-marquee flex w-max">
            <Message holiday={holiday} sale={sale} />
            <Message holiday={holiday} sale={sale} />
          </div>
        </div>
      </div>
    </div>
  )
}
