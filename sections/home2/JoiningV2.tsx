'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Find a Meeting',
    body: 'Discover a Busi Hunt chapter meeting near you — Chennai or Pondicherry. Events run every month.',
  },
  {
    number: '02',
    title: 'Get an Invite',
    body: 'Reach out and receive a personal invitation. Our team will walk you through what to expect.',
  },
  {
    number: '03',
    title: 'Attend & Join',
    body: 'Experience the energy first-hand. Meet the members and officially become part of the network.',
  },
]

export default function JoiningV2() {
  return (
    <section className="py-28 bg-surface overflow-hidden">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: sticky label */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32"
          >
            <p className="section-label mb-4">How It Works</p>
            <h2 className="section-title mb-6">
              Joining Us<br />Is <span className="gradient-text">Easy</span>
            </h2>
            <p className="font-inter text-muted text-lg leading-relaxed mb-10 max-w-sm">
              Three simple steps stand between you and South India's most powerful professional community.
            </p>
            <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
              Start Now <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right: numbered steps */}
          <div className="space-y-0">
            {steps.map(({ number, title, body }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex gap-8 pb-12 last:pb-0 group"
              >
                {/* Vertical connector */}
                {i < steps.length - 1 && (
                  <div className="absolute left-7 top-16 bottom-0 w-px bg-gray-200 group-last:hidden" />
                )}

                {/* Number circle */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white border-2 border-gray-200 group-hover:border-red-cta group-hover:bg-red-soft flex items-center justify-center transition-all duration-300 shadow-card">
                  <span className="font-mono font-bold text-sm text-navy group-hover:text-red-cta transition-colors">{number}</span>
                </div>

                {/* Content */}
                <div className="pt-3 pb-4 border-b border-gray-200 last:border-0 flex-1">
                  <h3 className="font-poppins font-bold text-navy text-2xl mb-3">{title}</h3>
                  <p className="font-inter text-muted text-base leading-relaxed">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
