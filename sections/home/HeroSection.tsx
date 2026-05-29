'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center overflow-hidden pt-20">
      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.07] dot-grid-dark" />

      {/* Glowing blobs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-red-cta/15 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float" />
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="container-tight relative z-10 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-8"
          >
            <Sparkles size={14} className="text-red-cta" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/80">
              Premium Business Network · Pondicherry & Chennai
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.08] mb-6"
          >
            Unlock a World of{' '}
            <span className="relative inline-block">
              <span className="gradient-text">Professional Growth</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-cta to-transparent origin-left"
              />
            </span>
            {' '}& Collaboration
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-inter text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Step into a realm where your career aspirations meet opportunity. With Busi Hunt, you&apos;re not just joining a forum — you&apos;re becoming part of a vibrant ecosystem dedicated to mutual success, innovation, and professional growth.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center mb-16"
          >
            <Link href="/how-to-join" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
              Join Community
              <ArrowRight size={16} />
            </Link>
            <Link href="/chapter/pondicherry" className="btn-outline flex items-center gap-2 text-base px-8 py-3.5">
              Find Your Chapter
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden max-w-2xl mx-auto"
          >
            {[
              { value: '100+', label: 'Active Members' },
              { value: '2', label: 'Active Chapters' },
              { value: '50+', label: 'Events / Year' },
              { value: '5+', label: 'Years Strong' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65 + i * 0.08 }}
                className="bg-white/5 backdrop-blur-sm py-5 px-4 text-center"
              >
                <div className="font-poppins font-bold text-2xl md:text-3xl text-white">{stat.value}</div>
                <div className="font-inter text-xs text-white/50 mt-0.5 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L1440 80L1440 20C1200 70 960 90 720 60C480 30 240 10 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
