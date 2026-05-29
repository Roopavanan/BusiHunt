'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  Quote, Mail, Award, Users, TrendingUp, Globe2,
  ArrowRight, GraduationCap, Briefcase, Target, Star,
  MessageCircle,
} from 'lucide-react'
import Link from 'next/link'

/* ── Data ── */

const achievements = [
  { icon: Briefcase, value: '18+', label: 'Years of Experience' },
  { icon: Users, value: '100+', label: 'Community Members Built' },
  { icon: Globe2, value: '100', label: 'Cities Vision' },
  { icon: Award, value: '4+', label: 'Industries Led' },
]

const industries = ['Media', 'Tourism', 'Interior Design', 'Construction']

const sections = [
  {
    icon: TrendingUp,
    title: 'Entrepreneurial Leadership',
    content:
      'In his capacity as the Director and Chairman of Busihunt, S. V. Anand spearheads an innovative initiative aimed at fostering collaboration and networking on a global scale. The vision revolves around the concept of uniting 100 cities through dynamic forums, where each city hosts 100 influential members. These forums — such as the Morning and Evening Business Forum — serve as catalysts for strategic partnerships and mutual growth opportunities.',
  },
  {
    icon: Target,
    title: 'Strategic Vision',
    content:
      'At Busihunt, the commitment is to cultivating robust communities of entrepreneurs and industry leaders, leveraging the power of connectivity and collective knowledge. Through meticulously curated forums and events, Busihunt provides a platform for meaningful dialogue, exchange of ideas, and professional development.',
  },
  {
    icon: Star,
    title: 'Commitment to Excellence',
    content:
      'Driven by a passion for innovation and excellence, Busihunt is dedicated to redefining the landscape of business forums. Prioritizing inclusivity, diversity, and integrity in all endeavors, ensuring that every member of the network has the opportunity to thrive and succeed.',
  },
]

/* ── Component ── */

export default function DirectorContent() {
  return (
    <>
      {/* ── Profile Section ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="grid lg:grid-cols-5 gap-14 lg:gap-16 items-start">

            {/* Photo col */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 relative"
            >
              {/* Main photo */}
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-xs mx-auto lg:mx-0 shadow-card-hover">
                <Image
                  src="/about/director.png"
                  alt="S. V. Anand — Director & Chairman, BusiHunt"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />

                {/* Name badge on photo */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-red-cta mb-1">
                    Director &amp; Chairman
                  </p>
                  <h3 className="font-poppins font-bold text-xl text-white leading-tight">
                    S. V. Anand
                  </h3>
                  <p className="font-inter text-xs text-white/60 mt-0.5">BusiHunt</p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="absolute -bottom-5 -right-3 lg:-right-5 bg-white rounded-2xl p-4 shadow-card-hover max-w-44 border border-red-soft"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-mono text-[10px] text-muted uppercase tracking-wider">Active Vision</span>
                </div>
                <p className="font-poppins font-bold text-navy text-xs leading-snug">
                  Uniting 100 Cities Globally
                </p>
              </motion.div>

              {/* Industries */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="mt-8 bg-surface rounded-2xl p-5"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">Industries Led</p>
                <div className="flex flex-wrap gap-2">
                  {industries.map((ind) => (
                    <span
                      key={ind}
                      className="bg-white border border-gray-100 text-navy font-inter text-xs font-medium px-3 py-1.5 rounded-full shadow-card"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Bio col */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <p className="section-label mb-3">Meet Our Founder</p>
              <h2 className="font-poppins font-bold text-4xl md:text-5xl text-navy leading-tight mb-2">
                S. V. Anand
              </h2>
              <p className="font-inter text-muted text-base mb-6">
                Director &amp; Chairman, BusiHunt
              </p>

              {/* Education badge */}
              <div className="inline-flex items-center gap-3 bg-surface border border-gray-100 rounded-xl px-4 py-2.5 mb-7">
                <GraduationCap size={18} className="text-red-cta flex-shrink-0" />
                <div>
                  <p className="font-poppins font-semibold text-navy text-sm">MSc — Computer Science</p>
                  <p className="font-inter text-xs text-muted">Pondicherry University</p>
                </div>
              </div>

              <div className="space-y-4 font-inter text-muted text-base leading-relaxed mb-8">
                <p>
                  With a solid foundation in Computer Science, having attained an MSc from Pondicherry University, S. V. Anand brings over <strong className="text-navy font-semibold">18 years of extensive experience</strong> across multiple industries, including media, tourism, interior design, and construction.
                </p>
                <p>
                  As the Director and Chairman of Busihunt, he spearheads an innovative initiative aimed at fostering collaboration and networking on a global scale — uniting entrepreneurs and industry leaders through dynamic business forums in cities across the world.
                </p>
                <p>
                  His vision: every city should have its own 100-member business forum — a Morning or Evening Business Forum — serving as a catalyst for strategic partnerships, mutual growth, and professional development.
                </p>
              </div>

              {/* Contact CTAs */}
              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-poppins font-semibold text-sm px-5 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
                <a
                  href="mailto:director@busihunt.com"
                  className="flex items-center gap-2 bg-surface hover:bg-red-soft text-navy hover:text-red-cta font-inter font-medium text-sm px-5 py-3 rounded-full transition-all duration-200"
                >
                  <Mail size={15} />
                  Send Email
                </a>
              </div>

              <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
                Join the Community <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Achievement Stats ── */}
      <section className="py-16 bg-surface">
        <div className="container-tight">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card text-center group hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-12 h-12 bg-red-soft group-hover:bg-red-cta rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                  <Icon size={20} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="font-poppins font-bold text-3xl text-navy">{value}</div>
                <div className="font-inter text-xs text-muted mt-1 leading-snug">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Sections ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="text-center mb-14">
            <p className="section-label mb-3">His Leadership</p>
            <h2 className="section-title">
              Vision, Strategy &amp;{' '}
              <span className="gradient-text">Excellence</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sections.map(({ icon: Icon, title, content }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative overflow-hidden bg-surface hover:bg-white rounded-3xl p-8 transition-all duration-300 hover:shadow-card border border-transparent hover:border-red-soft"
              >
                <div className="w-12 h-12 bg-red-soft group-hover:bg-red-cta rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon size={22} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-poppins font-bold text-navy text-lg mb-3 group-hover:text-red-cta transition-colors">
                  {title}
                </h3>
                <p className="font-inter text-muted text-sm leading-relaxed">{content}</p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-navy via-red-cta to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] dot-grid" />
        <div className="absolute -top-20 right-0 w-96 h-96 bg-red-cta/15 rounded-full blur-3xl" />

        <div className="container-tight relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <Quote size={52} className="text-red-cta mx-auto mb-8 opacity-50" />
            <blockquote className="font-poppins font-semibold text-2xl md:text-3xl lg:text-4xl text-white leading-tight italic mb-8">
              &ldquo;I invite you to join me on this transformative journey as we embark on a mission to empower entrepreneurs, foster collaboration, and shape the future of business globally. Together, let&apos;s build a vibrant community where success knows no bounds.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-red-cta flex-shrink-0">
                <Image
                  src="/about/director.png"
                  alt="S. V. Anand"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="text-left">
                <p className="font-poppins font-bold text-white text-base">S. V. Anand</p>
                <p className="font-inter text-xs text-white/50">Director &amp; Chairman, BusiHunt</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Join Us CTA with WhatsApp ── */}
      <section className="py-20 bg-surface">
        <div className="container-tight max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-10 lg:p-14 shadow-card-hover text-center"
          >
            <div className="w-16 h-16 bg-red-soft rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users size={28} className="text-red-cta" />
            </div>
            <p className="section-label mb-3">Join Us</p>
            <h2 className="font-poppins font-bold text-3xl text-navy mb-4 leading-snug">
              Be Part of This Transformative Journey
            </h2>
            <p className="font-inter text-muted text-base leading-relaxed max-w-xl mx-auto mb-8">
              Join S. V. Anand and the Busi Hunt community. Connect with like-minded entrepreneurs, grow your business, and help shape the future of professional networking.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-poppins font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md text-sm"
              >
                <MessageCircle size={17} />
                Connect on WhatsApp
              </a>
              <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
                Apply for Membership <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-navy inline-flex items-center gap-2">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
