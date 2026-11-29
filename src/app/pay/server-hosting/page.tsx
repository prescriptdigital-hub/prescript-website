import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SectionLabel from '@/components/ui/SectionLabel'
import PayButton from '@/components/pay/PayButton'

// Private payment page: sent to clients directly, not linked from the menu or listed by search engines.
export const metadata: Metadata = {
  title: 'Server Hosting (1 Year) | Prescript Digital',
  robots: { index: false, follow: false },
}

export default function ServerHostingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-pd-paper py-16 px-4">
        <div className="max-w-xl mx-auto bg-pd-surface border border-pd-line p-8">
          <SectionLabel>Payment</SectionLabel>
          <h1 className="font-display font-light text-3xl lg:text-4xl tracking-tighter text-pd-ink mb-3">Server Hosting (1 Year)</h1>
          <p className="text-pd-muted leading-relaxed mb-6">
            One year of server hosting from Prescript Digital, as agreed with our team. One payment covers 12 months.
          </p>
          <PayButton planName="Server Hosting (1 Year)" amountUSD={450} />
          <p className="text-sm text-pd-subtle mt-6">
            Questions before paying? Email hello@prescriptdigital.com.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
