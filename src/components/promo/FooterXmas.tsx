'use client'

import { promoActive } from '@/lib/pricing'
import SnowCanvas from './SnowCanvas'
import { ChristmasTree, SnowHill } from './ChristmasArt'

// Falling snow behind the footer during the sale.
export function FooterSnow() {
  if (!promoActive()) return null
  return <SnowCanvas density={0.7} />
}

// Snowy ground with small trees along the bottom of the footer.
export function FooterGround() {
  if (!promoActive()) return null
  return (
    <div aria-hidden="true" className="relative h-24 sm:h-28">
      <ChristmasTree className="absolute bottom-4 left-[4%] h-20 sm:h-24 w-auto" />
      <ChristmasTree className="absolute bottom-5 left-[10%] h-12 sm:h-16 w-auto" />
      <ChristmasTree className="absolute bottom-4 right-[8%] h-16 sm:h-20 w-auto" />
      <ChristmasTree className="absolute bottom-5 right-[3%] h-24 sm:h-28 w-auto" />
      <SnowHill className="absolute bottom-0 left-0 h-10 sm:h-14 w-full" />
    </div>
  )
}
