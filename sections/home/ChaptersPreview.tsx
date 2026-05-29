'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Users, Calendar, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const chapters = [
  {
    city: 'Chennai',
    tagline: 'The Business Capital of South India',
    description:
      'The Chennai chapter brings together the city\'s most dynamic entrepreneurs, startup founders, and corporate leaders in one powerful networking community.',
    members: 1800,
    events: 36,
    founded: '2019',
    href: '/chapter/chennai',
    highlight: 'Most Active Chapter',
    color: 'from-navy to-navy-accent',
    emoji: '🏙️',
  },
  {
    city: 'Pondicherry',
    tagline: 'Where Heritage Meets Innovation',
    description:
      'The Pondicherry chapter is a growing community of ambitious professionals and business owners networking in the Union Territory\'s unique business landscape.',
    members: 700,
    events: 18,
    founded: '2022',
    href: '/chapter/pondicherry',
    highlight: 'Fastest Growing',
    color: 'from-[#1a4a7a] to-navy',
    emoji: '🌊',
  },
]

export default function ChaptersPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container-tight">
        <SectionHeader
          label="Our Chapters"
          title="Choose Your <span class='gradient-text'>City</span>"
          subtitle="Each chapter has its own identity, events, and community — united by the Busi Hunt vision of purposeful business networking."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {chapters.map((chapter, i) => (
            <motion.div
              key={chapter.city}
              initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              {/* Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${chapter.color}`} />
              <div className="absolute inset-0 opacity-10 dot-grid-sm" />

              {/* Glow */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:bg-white/15 transition-all duration-500" />

              <div className="relative p-8 lg:p-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3 py-1 mb-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-white/80">{chapter.highlight}</span>
                </div>

                {/* Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{chapter.emoji}</div>
                  <div>
                    <h3 className="font-poppins font-bold text-3xl text-white">{chapter.city}</h3>
                    <p className="font-inter text-sm text-white/60 mt-0.5">{chapter.tagline}</p>
                  </div>
                </div>

                <p className="font-inter text-sm text-white/70 leading-relaxed mb-8">{chapter.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8 py-5 border-y border-white/15">
                  {[
                    { value: `${chapter.members}+`, label: 'Members', icon: Users },
                    { value: `${chapter.events}`, label: 'Events/Yr', icon: Calendar },
                    { value: chapter.founded, label: 'Founded', icon: MapPin },
                  ].map(({ value, label, icon: Icon }) => (
                    <div key={label} className="text-center">
                      <Icon size={14} className="text-white/40 mx-auto mb-1" />
                      <div className="font-poppins font-bold text-xl text-white">{value}</div>
                      <div className="font-inter text-[10px] uppercase tracking-wider text-white/50">{label}</div>
                    </div>
                  ))}
                </div>

                <Link
                  href={chapter.href}
                  className="inline-flex items-center gap-2 bg-white text-navy font-poppins font-semibold text-sm px-6 py-3 rounded-full hover:bg-red-cta hover:text-white transition-all duration-300 group-hover:-translate-y-0.5"
                >
                  Explore {chapter.city}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
