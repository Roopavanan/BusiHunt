'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Users, Calendar, ArrowRight, CheckCircle2, Star } from 'lucide-react'
import EventCard from '@/components/ui/EventCard'
import { events } from '@/data/events'

/* ── Types ── */

interface TeamMemberImage {
  src: string
  name: string
}

interface ChapterData {
  city: string
  tagline: string
  description: string
  heroEmoji: string
  heroImage?: string
  members: number
  eventsPerYear: number
  founded: string
  chapterId: string
  activities: string[]
  highlights: { name: string; role: string; company: string; image: string; quote: string }[]
  galleryImages: string[]
  hideMemberHighlights?: boolean
  teamGallery?: TeamMemberImage[]
  color?: string
}

/* ── Component ── */

export default function ChapterContent({ chapter }: { chapter: ChapterData }) {
  const chapterEvents = events
    .filter((e) => e.chapter.toLowerCase() === chapter.city.toLowerCase())
    .slice(0, 3)

  const introImage = chapter.heroImage ?? chapter.galleryImages[0]

  return (
    <>
      {/* ── Intro ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-label mb-3">{chapter.city} Chapter</p>
              <h2 className="section-title mb-4">{chapter.tagline}</h2>
              <p className="font-inter text-muted text-base leading-relaxed mb-8">
                {chapter.description}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { value: `${chapter.members}+`, label: 'Members', icon: Users },
                  { value: `${chapter.eventsPerYear}+`, label: 'Events/Year', icon: Calendar },
                  { value: chapter.founded, label: 'Founded', icon: MapPin },
                ].map(({ value, label, icon: Icon }) => (
                  <div key={label} className="bg-surface rounded-2xl p-4 text-center">
                    <Icon size={16} className="text-red-cta mx-auto mb-2" />
                    <div className="font-poppins font-bold text-xl text-navy">{value}</div>
                    <div className="font-inter text-xs text-muted">{label}</div>
                  </div>
                ))}
              </div>

              <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
                Join {chapter.city} Chapter <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden aspect-video bg-surface"
            >
              <Image
                src={introImage}
                alt={`${chapter.city} Chapter`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Networking Activities ── */}
      <section className="py-24 bg-surface">
        <div className="container-tight">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Networking Activities</p>
            <h2 className="section-title">
              What We Do in <span className="gradient-text">{chapter.city}</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapter.activities.map((activity, i) => (
              <motion.div
                key={activity}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-card"
              >
                <CheckCircle2 size={18} className="text-red-cta flex-shrink-0" />
                <span className="font-inter text-navy text-sm font-medium">{activity}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Events ── */}
      {chapterEvents.length > 0 && (
        <section className="py-24 bg-white">
          <div className="container-tight">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="section-label mb-3">Chapter Events</p>
                <h2 className="section-title">
                  Upcoming in <span className="gradient-text">{chapter.city}</span>
                </h2>
              </div>
              <Link
                href="/gallery"
                className="flex items-center gap-2 text-red-cta font-poppins font-semibold text-sm hover:gap-3 transition-all"
              >
                All Events <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chapterEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Member Voices (optional) ── */}
      {!chapter.hideMemberHighlights && (
        <section className="py-24 bg-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] dot-grid" />
          <div className="container-tight relative z-10">
            <div className="text-center mb-12">
              <p className="section-label mb-3">Member Voices</p>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white">
                Members Who <span className="gradient-text">Love</span> {chapter.city}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {chapter.highlights.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
                >
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={12} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="font-inter text-white/80 text-sm leading-relaxed italic mb-5">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-red-cta/50">
                      <Image src={member.image} alt={member.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-poppins font-semibold text-white text-sm">{member.name}</p>
                      <p className="font-inter text-xs text-white/50">
                        {member.role} · {member.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Team Gallery (when teamGallery provided) ── */}
      {chapter.teamGallery && chapter.teamGallery.length > 0 && (
        <section className="py-24 bg-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] dot-grid" />
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-red-cta/15 rounded-full blur-3xl" />

          <div className="container-tight relative z-10">
            <div className="text-center mb-14">
              <p className="section-label mb-3">{chapter.city} Chapter</p>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white">
                Meet Our <span className="gradient-text">Team</span>
              </h2>
              <p className="font-inter text-white/60 text-base mt-4 max-w-xl mx-auto">
                The people who make the {chapter.city} chapter extraordinary.
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 lg:gap-5">
              {chapter.teamGallery.map(({ src, name }, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, scale: 0.88, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="group flex flex-col items-center gap-2"
                >
                  {/* Portrait */}
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden ring-2 ring-white/10 group-hover:ring-red-cta transition-all duration-300 shadow-card group-hover:shadow-red">
                    <Image
                      src={src}
                      alt={name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-all duration-300" />
                  </div>

                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Event Gallery (when no teamGallery) ── */}
      {!chapter.teamGallery && (
        <section className="py-24 bg-surface">
          <div className="container-tight">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-label mb-2">{chapter.city} Gallery</p>
                <h2 className="section-title">
                  Moments from Our <span className="gradient-text">Events</span>
                </h2>
              </div>
              <Link
                href="/gallery"
                className="flex items-center gap-2 text-red-cta font-poppins font-semibold text-sm hover:gap-3 transition-all"
              >
                Full Gallery <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {chapter.galleryImages.slice(0, 6).map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative overflow-hidden rounded-2xl group ${
                    i === 0 || i === 5 ? 'aspect-square' : 'aspect-video'
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${chapter.city} event ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Join CTA ── */}
      <section className="py-20 bg-white">
        <div className="container-tight max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title mb-4">
              Ready to Join the {chapter.city} Chapter?
            </h2>
            <p className="section-subtitle mx-auto mb-8">
              Become part of {chapter.city}&apos;s most dynamic business networking community. Apply today and start
              connecting with the city&apos;s top entrepreneurs and professionals.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
                Apply to Join <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-navy inline-flex items-center gap-2">
                Ask Us Anything
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
