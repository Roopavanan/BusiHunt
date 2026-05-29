'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Mail, Handshake, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Find a Meeting',
    description:
      'Discover a Busi Hunt chapter meeting near you. We host regular networking events across our chapters — find one that fits your schedule.',
  },
  {
    number: '02',
    icon: Mail,
    title: 'Get an Invite',
    description:
      'Reach out to us and receive a personal invitation to your first Busi Hunt meeting. Our team will guide you through what to expect.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Attend Meeting & Join Busi Hunt',
    description:
      'Show up, experience the energy, meet fellow professionals, and officially become a part of the fastest growing business network.',
  },
]

export default function HowToJoinContent() {
  return (
    <>
      {/* 3 Steps */}
      <section className="py-24 bg-surface">
        <div className="container-tight">
          <div className="text-center mb-16">
            <p className="section-label mb-3">The Process</p>
            <h2 className="section-title">
              Joining Us Is <span className="gradient-text">Easy</span>
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-14 left-[16.66%] right-[16.66%] h-0.5 bg-gray-200 hidden lg:block" />

            <div className="grid md:grid-cols-3 gap-10">
              {steps.map(({ number, icon: Icon, title, description }, i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.18 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative z-10 w-28 h-28 bg-white border-2 border-surface rounded-full flex flex-col items-center justify-center shadow-card mb-6 hover:border-red-cta hover:shadow-red transition-all duration-300">
                    <Icon size={28} className="text-red-cta mb-1" />
                    <span className="font-mono text-xs text-muted">{number}</span>
                  </div>
                  <h3 className="font-poppins font-semibold text-navy text-lg mb-3">{title}</h3>
                  <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-16"
          >
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
              Join Us <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
