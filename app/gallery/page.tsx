import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import GalleryContent from '@/sections/gallery/GalleryContent'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse moments from Busi Hunt events — networking meetups, business summits, workshops, and more across Chennai and Pondicherry.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        title="Moments That Define <br/>Our Community"
        subtitle="From high-energy summits to intimate networking dinners — every event leaves a mark. Browse our gallery of unforgettable business moments."
        breadcrumbs={[{ label: 'Gallery' }]}
      />
      <GalleryContent />
    </>
  )
}
