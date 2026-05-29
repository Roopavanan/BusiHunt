'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTAV2() {
  return (
    <section className="py-28 bg-white">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-red-cta rounded-3xl overflow-hidden px-10 py-20 lg:py-28 text-center"
        >
          {/* Subtle dot grid */}
          <div className="absolute inset-0 opacity-10 dot-grid" />
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-navy/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60 mb-5">
              Ready to Grow?
            </p>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Join the Network.<br />Build the Future.
            </h2>
            <p className="font-inter text-lg text-white/70 leading-relaxed mb-10">
              Become part of South India's fastest growing business community. Your next big opportunity is one introduction away.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-red-cta font-poppins font-bold text-base px-8 py-4 rounded-full hover:bg-navy hover:text-white transition-all duration-300"
              >
                Join Us Today <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-poppins font-semibold text-base px-8 py-4 rounded-full hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
