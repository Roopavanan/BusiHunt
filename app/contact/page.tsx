import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import ContactContent from '@/sections/contact/ContactContent'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Busi Hunt team. Membership inquiries, event partnerships, or general questions — we\'re here to help.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact Us"
        title="Let's Start a <br/>Conversation"
        subtitle="Whether you're interested in joining, hosting an event, or simply want to learn more — reach out and we'll get back to you within 24 hours."
        breadcrumbs={[{ label: 'Contact' }]}
      />
      <ContactContent />
    </>
  )
}
