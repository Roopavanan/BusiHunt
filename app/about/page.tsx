import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AboutContent from '@/sections/about/AboutContent'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Welcome to Busihunt — where the heart of business growth beats strong. Discover our story, mission, philosophy, and the community that's changing professional networking.",
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Where Ambition Meets <br/>Action"
        subtitle="Busihunt is not just a platform — it's a community where ambition meets action, diversity fuels innovation, and connections evolve into collaborations."
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <AboutContent />
    </>
  )
}
