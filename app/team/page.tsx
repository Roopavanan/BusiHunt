import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import TeamPageContent from '@/sections/team/TeamPageContent'

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the dedicated team behind Busi Hunt — the leaders, directors, and professionals building Tamil Nadu\'s premier business networking community.',
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        label="Our Team"
        title="The People Behind <br/>Busi Hunt"
        subtitle="A dedicated team of entrepreneurs, community builders, and business professionals committed to creating extraordinary networking experiences."
        breadcrumbs={[{ label: 'Team' }]}
      />
      <TeamPageContent />
    </>
  )
}
