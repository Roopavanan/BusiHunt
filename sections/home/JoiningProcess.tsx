'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Mail, Users, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Find a Meeting',
    description: 'Discover upcoming Busi Hunt events and networking sessions in Chennai or Pondicherry that fit your schedule.',
    color: 'from-navy to-navy-accent',
  },
  {
    number: '02',
    icon: Mail,
    title: 'Get an Invite',
    description: 'Request your personal invitation. Our membership team will reach out to confirm your spot at the next meeting.',
    color: 'from-navy-accent to-[#1a4a7a]',
  },
  {
    number: '03',
    icon: Users,
    title: 'Attend & Join',
    description: 'Experience the Busi Hunt community first-hand. Attend the meeting, meet the members, and officially become part of the network.',
    color: 'from-red-cta to-red-hover',
  },
]

export default function JoiningProcess() {
  return (
    <section className="py-24 bg-white">
      <div className="container-tight">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-label mb-3"
          >
            Membership Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Joining Us Is <span className="gradient-text">Easy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle mx-auto mt-4"
          >
            Three simple steps stand between you and Tamil Nadu&apos;s most powerful business network.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line */}
          <div className="absolute top-14 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-navy via-navy-accent to-red-cta hidden md:block" style={{ zIndex: 0 }} />

          {steps.map(({ number, icon: Icon, title, description, color }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.18 }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Circle icon */}
              <div className={`relative z-10 w-28 h-28 bg-gradient-to-br ${color} rounded-full flex flex-col items-center justify-center shadow-card-hover mb-7 transition-transform duration-300 group-hover:scale-105`}>
                <Icon size={32} className="text-white mb-1" />
                <span className="font-mono text-[10px] text-white/70 uppercase tracking-wider">{number}</span>
              </div>

              {/* Card */}
              <div className="bg-white rounded-2xl p-6 shadow-card group-hover:shadow-card-hover transition-all duration-300 w-full border border-transparent group-hover:border-red-soft">
                <h3 className="font-poppins font-bold text-navy text-xl mb-3">{title}</h3>
                <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap gap-4 justify-center mt-12"
        >
          <Link href="/how-to-join" className="btn-primary flex items-center gap-2">
            Start Your Application
            <ArrowRight size={16} />
          </Link>
          <Link href="/gallery" className="btn-navy flex items-center gap-2">
            See Our Events
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
