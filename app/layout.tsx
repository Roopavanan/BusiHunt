import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Busi Hunt — Business Networking Community',
    template: '%s | Busi Hunt',
  },
  description:
    'Busi Hunt is a premium business networking community connecting entrepreneurs, executives, startups, and professionals across cities. Join a chapter near you.',
  keywords: [
    'business networking',
    'entrepreneur community',
    'startup network',
    'professional networking',
    'Chennai business',
    'Pondicherry business',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Busi Hunt',
    title: 'Busi Hunt — Business Networking Community',
    description:
      'A premium business networking community connecting entrepreneurs and professionals across cities.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
