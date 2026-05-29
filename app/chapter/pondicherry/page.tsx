import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import ChapterContent from '@/sections/chapter/ChapterContent'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pondicherry Chapter',
  description:
    "Busi Hunt Pondicherry Chapter — join the fastest-growing business networking community in the Union Territory.",
}

/* ── Team member portraits from /public/pondicherry/ ── */
const teamGallery = [
  { src: '/pondicherry/anand.png',          name: 'Anand' },
  { src: '/pondicherry/arunkumar.png',       name: 'Arun Kumar' },
  { src: '/pondicherry/babu.png',            name: 'Babu' },
  { src: '/pondicherry/devaraj.png',         name: 'Devaraj' },
  { src: '/pondicherry/duraikannu.png',      name: 'Duraikannu' },
  { src: '/pondicherry/madhurai.png',        name: 'Madhurai' },
  { src: '/pondicherry/murugan.png',         name: 'Murugan' },
  { src: '/pondicherry/parvin.png',          name: 'Parvin' },
  { src: '/pondicherry/sakari.png',          name: 'Sakari' },
  { src: '/pondicherry/sathishkumar.png',    name: 'Sathish Kumar' },
  { src: '/pondicherry/thanigaivelan.png',   name: 'Thanigaivelan' },
  { src: '/pondicherry/vairamani.png',       name: 'Vairamani' },
]

const pondicherryData = {
  city: 'Pondicherry',
  tagline: 'Where Heritage Meets Innovation',
  description:
    'The Pondicherry chapter of Busi Hunt is a growing community of ambitious professionals, business owners, and entrepreneurs in the Union Territory. We bring together the diverse business landscape of Pondicherry — from tourism and hospitality to IT, manufacturing, and trade — in one powerful network.',
  heroEmoji: '🌊',
  /* ── Use the actual Pondicherry landmark image as the intro image ── */
  heroImage: '/pondicherry/pondi.jpg',
  members: 700,
  eventsPerYear: 18,
  founded: '2022',
  chapterId: 'pondicherry',
  activities: [
    'Monthly networking meetups',
    'Startup ecosystem events',
    'Tourism & hospitality networking',
    'Export & trade circles',
    'Young entrepreneur programs',
    'Business mentorship sessions',
    'Cross-chapter collaborations',
    'Industry workshop series',
    'Social entrepreneurship events',
    'Women in business forums',
    'Tech & innovation meetups',
    'Annual chapter gala',
  ],
  /* highlights kept in data but hidden via hideMemberHighlights */
  highlights: [],
  hideMemberHighlights: true,
  /* ── Real team portraits replace the unsplash event gallery ── */
  teamGallery,
  galleryImages: [],
}

export default function PondicherryPage() {
  return (
    <>
      <PageHero
        label="Pondicherry Chapter"
        title="Business Networking in the <br/>City of Serenity"
        subtitle="Join 700+ professionals building meaningful connections in Pondicherry's fastest-growing business network."
        breadcrumbs={[
          { label: 'Chapter', href: '/chapter/pondicherry' },
          { label: 'Pondicherry' },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/how-to-join" className="btn-primary flex items-center gap-2">
            Join Pondicherry Chapter <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn-outline flex items-center gap-2">
            Learn More
          </Link>
        </div>
      </PageHero>
      <ChapterContent chapter={pondicherryData} />
    </>
  )
}
