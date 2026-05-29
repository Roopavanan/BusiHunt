'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const benefits = [
  'Access to exclusive networking events',
  'Direct connections with business leaders',
  'Mentorship from experienced entrepreneurs',
  'Business opportunities and referrals',
]

export default function CTASection() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.06] dot-grid" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-cta/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

      <div className="container-tight relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">Ready to Join?</p>
            <h2 className="font-poppins font-bold text-4xl lg:text-5xl text-white leading-tight mb-5">
              Be Part of Tamil Nadu&apos;s Premier Business Network
            </h2>
            <p className="font-inter text-white/60 text-lg leading-relaxed mb-8">
              Join 2,500+ entrepreneurs and professionals already growing their businesses through the power of the Busi Hunt community.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/how-to-join" className="btn-primary flex items-center gap-2">
                Apply for Membership
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-outline flex items-center gap-2">
                Talk to Us First
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-3xl p-8"
          >
            <h3 className="font-poppins font-semibold text-white text-xl mb-6">Membership Includes</h3>
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-red-cta flex-shrink-0" />
                  <span className="font-inter text-white/80 text-sm">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/15 pt-6">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-accent to-red-cta border-2 border-navy flex items-center justify-center text-white text-xs font-poppins font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-poppins font-semibold text-white text-sm">Join 2,500+ members</p>
                  <p className="font-inter text-xs text-white/50">Across Chennai & Pondicherry</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
