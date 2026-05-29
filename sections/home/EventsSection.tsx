'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { events } from '@/data/events'
import EventCard from '@/components/ui/EventCard'
import SectionHeader from '@/components/ui/SectionHeader'

export default function EventsSection() {
  const upcomingEvents = events.slice(0, 3)

  return (
    <section className="py-24 bg-surface">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            label="Upcoming Events"
            title="Join Us at Our <span class='gradient-text'>Next Event</span>"
            subtitle="Premium business events designed for meaningful connections and real growth opportunities."
            centered={false}
            className="mb-0"
          />
          <Link
            href="/gallery"
            className="flex items-center gap-2 font-poppins font-semibold text-sm text-red-cta hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            View All Events <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/contact" className="btn-navy inline-flex items-center gap-2">
            Host an Event With Us <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
