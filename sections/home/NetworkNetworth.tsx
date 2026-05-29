'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Network,
  GraduationCap,
  TrendingUp,
  Globe2,
  Users2,
  BookOpen,
  ArrowRight,
  ChevronRight,
} from 'lucide-react'

const growCards = [
  {
    icon: Network,
    title: 'Grow Your Network',
    description:
      'Expand your circle with Busi Hunt: Connect, engage, and succeed among industry leaders and innovators.',
    color: 'bg-navy',
    textColor: 'text-white',
    iconBg: 'bg-white/15',
    iconColor: 'text-white',
  },
  {
    icon: GraduationCap,
    title: 'Grow Your Skills',
    description:
      'Empower your career with continuous learning. Elevate skills, embrace new challenges, and unlock your full potential today!',
    color: 'bg-red-cta',
    textColor: 'text-white',
    iconBg: 'bg-white/20',
    iconColor: 'text-white',
  },
  {
    icon: TrendingUp,
    title: 'Grow Your Business',
    description:
      'Boost your business with strategic insights and connections. Dive into growth, innovation, and success. Elevate now!',
    color: 'bg-white',
    textColor: 'text-navy',
    iconBg: 'bg-red-soft',
    iconColor: 'text-red-cta',
  },
]

const howWeHelp = [
  {
    icon: Network,
    title: 'Networking Opportunities',
    description: 'Regular curated events designed to introduce you to the right people at the right time.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Sharing',
    description: 'Learn from industry experts, successful entrepreneurs, and seasoned professionals.',
  },
  {
    icon: GraduationCap,
    title: 'Personal Development',
    description: 'Workshops, masterclasses, and mentorship programmes to help you become your best self.',
  },
  {
    icon: Globe2,
    title: 'Global Community',
    description: 'Connect with a network that extends beyond borders — global thinking, local action.',
  },
  {
    icon: Users2,
    title: 'Professional Development',
    description: 'Build the professional reputation and credibility that opens doors to your next opportunity.',
  },
]

export default function NetworkNetworth() {
  return (
    <>
      {/* Your Network Is Your Networth */}
      <section className="py-24 bg-surface">
        <div className="container-tight">
          {/* Header */}
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="section-label mb-3"
            >
              Community Value
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title"
            >
              Your Network Is{' '}
              <span className="gradient-text">Your Networth</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="section-subtitle mx-auto mt-4"
            >
              Be a part of the fastest growing business network. Grow your network, grow your skills, grow your business.
            </motion.p>
          </div>

          {/* Grow cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {growCards.map(({ icon: Icon, title, description, color, textColor, iconBg, iconColor }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative overflow-hidden rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1 ${color}`}
              >
                <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center mb-5`}>
                  <Icon size={26} className={iconColor} />
                </div>
                <h3 className={`font-poppins font-bold text-2xl mb-3 ${textColor}`}>{title}</h3>
                <p className={`font-inter text-sm leading-relaxed ${textColor} opacity-80`}>{description}</p>

                <div className={`absolute bottom-6 right-6 w-8 h-8 rounded-full ${iconBg} flex items-center justify-center`}>
                  <ChevronRight size={14} className={iconColor} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Busi Hunt paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 lg:p-12 shadow-card border border-gray-50 mb-10"
          >
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="section-label mb-3">Why Busi Hunt?</p>
                <h3 className="font-poppins font-bold text-navy text-2xl md:text-3xl mb-4 leading-snug">
                  Get Business Networking Tips &amp; More From Busi Hunt
                </h3>
                <p className="font-inter text-muted text-base leading-relaxed mb-6">
                  At Busi Hunt, we believe in the power of community, collaboration, and continuous learning. Our goal is to provide you with the support, connections, and resources needed to grow your business and achieve your professional aspirations.
                </p>
                <Link
                  href="/how-to-join"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Join the Community
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '100+', label: 'Active Members' },
                  { value: '50+', label: 'Events Per Year' },
                  { value: '2', label: 'City Chapters' },
                  { value: '5+', label: 'Years of Impact' },
                ].map(({ value, label }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="bg-surface rounded-2xl p-5 text-center"
                  >
                    <div className="font-poppins font-bold text-3xl text-navy">{value}</div>
                    <div className="font-inter text-xs text-muted mt-1">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How Busi Hunt Will Help You */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="section-label mb-3"
            >
              Member Benefits
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title"
            >
              How Busi Hunt Will{' '}
              <span className="gradient-text">Help You</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {howWeHelp.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden bg-surface hover:bg-white rounded-2xl p-7 transition-all duration-300 hover:shadow-card border border-transparent hover:border-red-soft"
              >
                {/* Number */}
                <span className="absolute top-5 right-5 font-poppins font-bold text-5xl text-navy/5 group-hover:text-red-cta/10 transition-colors duration-300 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="w-12 h-12 bg-red-soft group-hover:bg-red-cta rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon size={22} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-poppins font-semibold text-navy text-lg mb-2 group-hover:text-red-cta transition-colors duration-200">
                  {title}
                </h3>
                <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}

            {/* CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="relative overflow-hidden bg-gradient-hero rounded-2xl p-7 flex flex-col justify-between"
            >
              <div className="absolute inset-0 opacity-[0.07] dot-grid-sm" />
              <div className="relative z-10">
                <p className="font-mono text-xs uppercase tracking-widest text-red-cta mb-3">Ready?</p>
                <h3 className="font-poppins font-bold text-white text-xl mb-3 leading-snug">
                  Start Your Journey Today
                </h3>
                <p className="font-inter text-white/60 text-sm mb-6">
                  Join Busi Hunt and unlock a world of professional growth and collaboration.
                </p>
                <Link
                  href="/how-to-join"
                  className="inline-flex items-center gap-2 bg-white text-navy font-poppins font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-red-cta hover:text-white transition-all duration-300"
                >
                  Apply Now <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
