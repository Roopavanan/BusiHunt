'use client'

import { motion } from 'framer-motion'
import { Handshake, Zap, Globe, Shield, TrendingUp, Users2 } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const features = [
  {
    icon: Handshake,
    title: 'Curated Connections',
    description:
      'Every member is vetted to ensure quality networking. Connect with serious business professionals who share your ambition.',
  },
  {
    icon: Zap,
    title: 'High-Impact Events',
    description:
      'From intimate roundtables to flagship summits — our events are designed for meaningful business conversations.',
  },
  {
    icon: Globe,
    title: 'Multi-City Network',
    description:
      'Active chapters in Chennai and Pondicherry give you a connected network across Tamil Nadu and beyond.',
  },
  {
    icon: Shield,
    title: 'Trusted Community',
    description:
      'A safe, professional environment built on trust, mutual respect, and a shared commitment to growth.',
  },
  {
    icon: TrendingUp,
    title: 'Business Growth',
    description:
      'Members consistently report new clients, partners, investors, and opportunities from our network.',
  },
  {
    icon: Users2,
    title: 'Peer Mentorship',
    description:
      'Learn from experienced entrepreneurs and leaders who have navigated the challenges you face today.',
  },
]

export default function WhyBusiHunt() {
  return (
    <section className="py-24 bg-surface">
      <div className="container-tight">
        <SectionHeader
          label="Why Busi Hunt"
          title="Built for <span class='gradient-text'>Serious</span> Business People"
          subtitle="We don't just host events — we build a professional ecosystem where lasting partnerships are formed and businesses thrive."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-red-soft"
            >
              <div className="w-12 h-12 bg-red-soft rounded-xl flex items-center justify-center mb-5 group-hover:bg-red-cta transition-colors duration-300">
                <Icon size={22} className="text-red-cta group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-poppins font-semibold text-navy text-lg mb-2">{title}</h3>
              <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
