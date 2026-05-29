'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HeroV2() {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden flex items-stretch pt-20">
      <div className="absolute inset-0 opacity-[0.05] dot-grid-dark" />

      <div className="w-full flex flex-col lg:flex-row">
        {/* ── Left: text column ── */}
        <div className="relative z-10 flex flex-col justify-center lg:w-1/2 px-8 md:px-16 lg:px-24 py-24 lg:py-32">
          <motion.span
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <span className="w-8 h-0.5 bg-red-cta" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Business Networking Community
            </span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-poppins font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-8"
          >
            Build<br />
            Connections<br />
            That <span className="text-red-cta">Build</span><br />
            Business.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-inter text-lg text-white/60 leading-relaxed mb-10 max-w-md"
          >
            Join South India's fastest growing professional network. Real referrals, real relationships, real results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/how-to-join" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
              Join Community <ArrowRight size={16} />
            </Link>
            <Link href="/about" className="btn-outline flex items-center gap-2 text-base px-8 py-4">
              Our Story
            </Link>
          </motion.div>

          {/* Bottom stat strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex gap-8 mt-16 border-t border-white/10 pt-8"
          >
            {[
              { value: '100+', label: 'Members' },
              { value: '2',    label: 'Chapters' },
              { value: '50+',  label: 'Events/yr' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-poppins font-bold text-3xl text-white">{value}</div>
                <div className="font-inter text-xs text-white/40 uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: image column ── */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative hidden lg:block lg:w-1/2"
        >
          <Image
            src="/join/banner.png"
            alt="Busi Hunt Community"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Gradient fade left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A52] via-[#0A2A52]/30 to-transparent" />

          {/* Floating card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="absolute bottom-16 right-10 bg-white rounded-2xl px-6 py-5 shadow-card-hover max-w-[220px]"
          >
            <div className="font-mono text-xs text-red-cta uppercase tracking-wider mb-1">Est. 2019</div>
            <div className="font-poppins font-bold text-navy text-lg leading-snug">
              Pondicherry's #1 Business Network
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
