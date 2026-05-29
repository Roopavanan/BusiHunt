import type { Metadata } from 'next'
import HeroSection from '@/sections/home/HeroSection'
import JoiningProcess from '@/sections/home/JoiningProcess'
import FastestGrowingNetwork from '@/sections/home/FastestGrowingNetwork'
import NetworkNetworth from '@/sections/home/NetworkNetworth'
import ChaptersPreview from '@/sections/home/ChaptersPreview'
import EventsSection from '@/sections/home/EventsSection'
import TestimonialsSection from '@/sections/home/TestimonialsSection'
import CTASection from '@/sections/home/CTASection'

export const metadata: Metadata = {
  title: 'Busi Hunt — Business Networking Community',
  description:
    "Join Busi Hunt — Pondicherry's fastest growing business network connecting entrepreneurs, executives, and professionals across South India.",
}

export default function HomePage() {
  return (
    <>
      {/* Hero: Unlock a world of professional growth */}
      <HeroSection />

      {/* Section 2: Joining Us Is Easy — 3 steps */}
      <JoiningProcess />

      {/* Section 3: Pondicherry's Fastest Growing Business Network */}
      <FastestGrowingNetwork />

      {/* Section 4: Your Network Is Your Networth + How Busi Hunt Will Help You */}
      <NetworkNetworth />

      {/* Chapter cards (Chennai / Pondicherry) */}
      <ChaptersPreview />

      {/* Upcoming events */}
      <EventsSection />

      {/* Member testimonials */}
      <TestimonialsSection />

      {/* Final CTA */}
      <CTASection />
    </>
  )
}
