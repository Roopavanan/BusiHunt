import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import DirectorContent from '@/sections/about/DirectorContent'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Director',
  description:
    'Meet S. V. Anand — Director & Chairman of BusiHunt. 18+ years of experience across media, tourism, interior design, and construction. Visionary behind a global 100-city networking movement.',
}

export default function DirectorPage() {
  return (
    <>
      <PageHero
        label="Leadership"
        title="S. V. Anand — Director &amp; <br/>Chairman, BusiHunt"
        subtitle="MSc in Computer Science from Pondicherry University. 18+ years across media, tourism, interior design and construction. Visionary behind Busihunt's 100-city global networking movement."
        breadcrumbs={[{ label: 'About', href: '/about' }, { label: 'About Director' }]}
      >
        <div className="flex flex-wrap gap-4">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-poppins font-semibold px-6 py-3 rounded-full transition-all duration-300 text-sm"
          >
            <MessageCircle size={16} />
            Connect on WhatsApp
          </a>
          <Link href="/how-to-join" className="btn-outline text-sm px-6 py-3">
            Join the Community
          </Link>
        </div>
      </PageHero>
      <DirectorContent />
    </>
  )
}
