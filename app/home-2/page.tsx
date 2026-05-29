import type { Metadata } from 'next'
import HeroV2 from '@/sections/home2/HeroV2'
import StatsBarV2 from '@/sections/home2/StatsBarV2'
import ManifestoV2 from '@/sections/home2/ManifestoV2'
import JoiningV2 from '@/sections/home2/JoiningV2'
import ChaptersV2 from '@/sections/home2/ChaptersV2'
import MarqueeTestimonialsV2 from '@/sections/home2/MarqueeTestimonialsV2'
import CTAV2 from '@/sections/home2/CTAV2'

export const metadata: Metadata = {
  title: 'Busi Hunt — Business Networking Community',
  description:
    "Join Busi Hunt — South India's fastest growing business network connecting entrepreneurs, executives, and professionals.",
}

export default function HomeV2Page() {
  return (
    <>
      <HeroV2 />
      <StatsBarV2 />
      <ManifestoV2 />
      <JoiningV2 />
      <ChaptersV2 />
      <MarqueeTestimonialsV2 />
      <CTAV2 />
    </>
  )
}
