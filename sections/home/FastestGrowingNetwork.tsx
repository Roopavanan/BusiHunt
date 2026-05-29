'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Users, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react'

const benefits = [
  'Grow your business using referrals',
  'Access exclusive networking events',
  'Connect with verified business professionals',
  'Mentorship from experienced entrepreneurs',
  'Cross-industry partnership opportunities',
  'Dedicated chapter community support',
]

export default function FastestGrowingNetwork() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.06] dot-grid" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-cta/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-white/5 rounded-full blur-3xl" />

      <div className="container-tight relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-red-cta rounded-full animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-white/70">
                Pondicherry &amp; Chennai
              </span>
            </div>

            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
              Pondicherry&apos;s{' '}
              <span className="gradient-text">Fastest Growing</span>{' '}
              Business Network
            </h2>

            <p className="font-inter text-white/60 text-lg leading-relaxed mb-8">
              Be a part of a rapidly expanding community of entrepreneurs, executives, and professionals committed to collective growth through the power of referrals and genuine connections.
            </p>

            {/* Benefits list */}
            <ul className="space-y-3 mb-10">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={17} className="text-red-cta flex-shrink-0" />
                  <span className="font-inter text-sm text-white/80">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
              Join Today
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right — Member stat card + visual */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            {/* Big stat */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35, type: 'spring', stiffness: 120 }}
                className="inline-flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-red-cta rounded-full flex items-center justify-center mb-4 shadow-red">
                  <Users size={36} className="text-white" />
                </div>
                <div className="font-poppins font-bold text-6xl text-white leading-none">100<span className="text-red-cta">+</span></div>
                <div className="font-inter text-white/60 text-base mt-2 uppercase tracking-wider">Active Members</div>
              </motion.div>
            </div>

            {/* Secondary stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, value: 'Growing', label: 'Every Month', accent: true },
                { icon: Users, value: '2 Cities', label: 'Chennai & Pondicherry', accent: false },
              ].map(({ icon: Icon, value, label, accent }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className={`rounded-2xl p-5 text-center ${
                    accent
                      ? 'bg-red-cta border border-red-cta/30'
                      : 'bg-white/10 border border-white/20'
                  }`}
                >
                  <Icon size={22} className="text-white mx-auto mb-2 opacity-80" />
                  <div className="font-poppins font-bold text-xl text-white">{value}</div>
                  <div className="font-inter text-xs text-white/60 mt-0.5">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-white/8 border border-white/15 rounded-2xl p-5">
              <p className="font-inter text-white/70 text-sm italic leading-relaxed">
                &ldquo;Your network is your net worth. Every connection you make at Busi Hunt is an investment in your future.&rdquo;
              </p>
              <p className="font-mono text-xs text-red-cta uppercase tracking-wider mt-3">— Busi Hunt Community</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
