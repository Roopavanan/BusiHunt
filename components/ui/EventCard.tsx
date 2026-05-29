'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface Event {
  title: string
  date: string
  location: string
  attendees: number
  category: string
  href?: string
  image?: string
}

export default function EventCard({ event, index = 0 }: { event: Event; index?: number }) {
  const categoryColors: Record<string, string> = {
    networking: 'bg-blue-50 text-blue-700',
    workshop: 'bg-green-50 text-green-700',
    summit: 'bg-red-soft text-red-cta',
    meetup: 'bg-purple-50 text-purple-700',
    conference: 'bg-amber-50 text-amber-700',
  }

  const colorClass = categoryColors[event.category.toLowerCase()] || 'bg-surface text-muted'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group card p-6 flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full ${colorClass}`}>
          {event.category}
        </span>
        <div className="text-right">
          <div className="font-mono text-xs text-muted">{event.date}</div>
        </div>
      </div>

      <h3 className="font-poppins font-semibold text-navy text-lg leading-snug group-hover:text-red-cta transition-colors duration-200">
        {event.title}
      </h3>

      <div className="flex flex-col gap-2 text-sm font-inter text-muted">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-red-cta flex-shrink-0" />
          {event.date}
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-red-cta flex-shrink-0" />
          {event.location}
        </div>
        <div className="flex items-center gap-2">
          <Users size={14} className="text-red-cta flex-shrink-0" />
          {event.attendees}+ attendees
        </div>
      </div>

      {event.href && (
        <Link
          href={event.href}
          className="flex items-center gap-2 text-red-cta font-poppins font-semibold text-sm hover:gap-3 transition-all duration-200 mt-auto"
        >
          Learn More <ArrowRight size={14} />
        </Link>
      )}
    </motion.div>
  )
}
