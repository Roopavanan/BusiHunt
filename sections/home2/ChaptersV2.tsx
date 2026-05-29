'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Users, Calendar } from 'lucide-react'

const chapters = [
  {
    city: 'Pondicherry',
    tagline: 'Where Heritage Meets Innovation',
    members: '700+',
    events: '18',
    image: '/pondicherry/pondi.jpg',
    href: '/chapter/pondicherry',
    accent: 'from-navy/80 via-navy/50 to-transparent',
  },
  {
    city: 'Chennai',
    tagline: 'The Engine of South India',
    members: '1800+',
    events: '36',
    image: null,
    href: '/chapter/chennai',
    accent: 'from-[#14365F]/90 via-[#14365F]/50 to-transparent',
  },
]

export default function ChaptersV2() {
  return (
    <section className="py-28 bg-white">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Our Chapters</p>
          <h2 className="section-title">
            Find Your <span className="gradient-text">City</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {chapters.map(({ city, tagline, members, events, image, href, accent }, i) => (
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-navy cursor-pointer"
            >
              {/* Background image or gradient */}
              {image ? (
                <Image
                  src={image}
                  alt={city}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-navy-accent to-navy" />
              )}

              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${accent}`} />
              <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/20 transition-all duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                {/* Top */}
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-white/60" />
                  <span className="font-mono text-xs text-white/60 uppercase tracking-widest">{city}</span>
                </div>

                {/* Bottom */}
                <div>
                  <h3 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-2">
                    {city}
                  </h3>
                  <p className="font-inter text-white/70 text-sm mb-6">{tagline}</p>

                  <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-red-cta" />
                      <span className="font-inter text-sm text-white/80">{members} members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-red-cta" />
                      <span className="font-inter text-sm text-white/80">{events} events/yr</span>
                    </div>
                  </div>

                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 bg-white text-navy font-poppins font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-red-cta hover:text-white transition-all duration-300"
                  >
                    Explore Chapter <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
