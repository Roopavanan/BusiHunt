'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Network, Handshake, TrendingUp, Shield } from 'lucide-react'

const pillars = [
  { icon: Network,    title: 'Referral-Driven Growth',   body: 'Our members actively refer business to each other — creating a self-sustaining engine of growth.' },
  { icon: Handshake,  title: 'Genuine Connections',      body: 'We prioritise quality over quantity. Every meeting is designed to create meaningful, lasting relationships.' },
  { icon: TrendingUp, title: 'Collective Success',       body: 'When one member wins, the whole network benefits. We celebrate growth together.' },
  { icon: Shield,     title: 'Trusted Community',        body: 'Verified professionals only. A safe, curated space to share, collaborate, and do business.' },
]

export default function ManifestoV2() {
  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="container-tight">
        {/* Large manifesto text */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 max-w-4xl"
        >
          <p className="section-label mb-5">Our Philosophy</p>
          <h2 className="font-poppins font-bold text-5xl md:text-6xl lg:text-7xl text-navy leading-[1.05]">
            Your Network
            <br />
            Is Your{' '}
            <span className="relative inline-block">
              Net Worth
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute -bottom-2 left-0 right-0 h-1.5 bg-red-cta origin-left rounded-full"
              />
            </span>
          </h2>
          <p className="font-inter text-xl text-muted leading-relaxed mt-8 max-w-2xl">
            Every successful business is built on trust, relationships, and the right introductions at the right time. Busi Hunt creates those moments — systematically, repeatedly, at scale.
          </p>
        </motion.div>

        {/* 4-pillar grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group border border-surface rounded-3xl p-7 hover:border-red-soft hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-soft flex items-center justify-center mb-5 group-hover:bg-red-cta transition-colors duration-300">
                <Icon size={20} className="text-red-cta group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-poppins font-semibold text-navy text-lg mb-3">{title}</h3>
              <p className="font-inter text-muted text-sm leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <Link href="/about" className="inline-flex items-center gap-2 text-red-cta font-poppins font-semibold text-sm hover:gap-3 transition-all duration-200">
            Read Our Story <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
