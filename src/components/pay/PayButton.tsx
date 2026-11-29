'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import PaymentModal from '@/components/ui/PaymentModal'
import { CURRENCY_RATES } from '@/lib/pricing'

export default function PayButton({ planName, amountUSD }: { planName: string; amountUSD: number }) {
  const [currency, setCurrency] = useState<'usd' | 'ngn'>('usd')
  const [open, setOpen] = useState(false)
  const amountNGN = amountUSD * CURRENCY_RATES.ngn
  const option = (value: 'usd' | 'ngn', label: string) => (
    <button
      type="button"
      aria-pressed={currency === value}
      onClick={() => setCurrency(value)}
      className={`flex-1 px-4 py-2.5 text-sm font-semibold border-[1.5px] border-pd-oxblood ${currency === value ? 'bg-pd-oxblood text-pd-cream' : 'text-pd-oxblood'}`}
    >
      {label}
    </button>
  )

  return (
    <>
      <div className="flex gap-3 mb-5">
        {option('usd', 'Pay in USD $')}
        {option('ngn', 'Pay in NGN ₦')}
      </div>
      <p className="font-display font-light text-4xl text-pd-ink mb-1">
        {currency === 'usd' ? `$${amountUSD.toLocaleString()}` : `₦${amountNGN.toLocaleString()}`}
      </p>
      <p className="text-sm text-pd-subtle mb-6">One-time payment for 12 months</p>
      <Button size="lg" className="w-full" onClick={() => setOpen(true)}>Pay now</Button>
      {open && (
        <PaymentModal planName={planName} amountUSD={amountUSD} amountNGN={amountNGN} currency={currency} periodLabel="1 year" onClose={() => setOpen(false)} />
      )}
    </>
  )
}
