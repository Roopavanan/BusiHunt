import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import ChapterContent from '@/sections/chapter/ChapterContent'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Chennai Chapter',
  description: 'Busi Hunt Chennai Chapter — join Tamil Nadu\'s most active business networking community in the business capital of South India.',
}

const chennaiData = {
  city: 'Chennai',
  tagline: 'The Business Capital of South India',
  description:
    'The Chennai chapter of Busi Hunt is Tamil Nadu\'s most active business networking community. Bringing together the city\'s most dynamic entrepreneurs, startup founders, C-suite executives, and corporate leaders, we create the ideal environment for meaningful connections and real business growth.',
  heroEmoji: '🏙️',
  members: 1800,
  eventsPerYear: 36,
  founded: '2019',
  chapterId: 'chennai',
  activities: [
    'Monthly networking breakfasts',
    'Quarterly business summits',
    'Investor pitch nights',
    'Women entrepreneurs meet',
    'Industry-specific roundtables',
    'Startup showcase events',
    'Leadership speaker series',
    'Business mentorship programs',
    'Partner & referral circles',
    'Annual gala & awards',
    'Workshop & masterclasses',
    'Social impact initiatives',
  ],
  highlights: [
    {
      name: 'Vikram Anand',
      role: 'CEO',
      company: 'TechBridge Solutions',
      image: 'https://randomuser.me/api/portraits/men/23.jpg',
      quote: 'Busi Hunt Chennai changed the trajectory of my business. The connections I made here led to my biggest partnership deal.',
    },
    {
      name: 'Sanjay Krishnan',
      role: 'Managing Director',
      company: 'Krishnan & Associates',
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      quote: 'The quality of events and the calibre of members in this chapter is exceptional. Highly recommend to any serious professional.',
    },
    {
      name: 'Nithya Balakrishnan',
      role: 'Entrepreneur',
      company: 'The Creative Studio',
      image: 'https://randomuser.me/api/portraits/women/51.jpg',
      quote: 'As a first-time entrepreneur, Busi Hunt Chennai gave me the community and confidence to build my business.',
    },
  ],
  galleryImages: [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  ],
}

export default function ChennaiPage() {
  return (
    <>
      <PageHero
        label="Chennai Chapter"
        title="Business Networking in the <br/>Heart of South India"
        subtitle="Join 1,800+ entrepreneurs and professionals building meaningful connections in Chennai's most vibrant business community."
        breadcrumbs={[{ label: 'Chapter', href: '/chapter/chennai' }, { label: 'Chennai' }]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/how-to-join" className="btn-primary flex items-center gap-2">
            Join Chennai Chapter <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn-outline flex items-center gap-2">
            Learn More
          </Link>
        </div>
      </PageHero>
      <ChapterContent chapter={chennaiData} />
    </>
  )
}
