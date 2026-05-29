'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  { name: 'Rajesh Kumar',    role: 'CEO, TechStart Pondicherry',  quote: 'Busi Hunt changed the way I do business. The referrals I receive every month have directly contributed to 30% of my annual revenue.' },
  { name: 'Anitha Reddy',    role: 'Founder, Creative Studio',    quote: 'I came looking for clients and found lifelong partners. The quality of people in this network is exceptional.' },
  { name: 'Lakshmi Priya',   role: 'Director, Trade Solutions',   quote: 'The structured meetings and genuine community support make Busi Hunt unlike any other networking group I have tried.' },
  { name: 'Mohan Das',       role: 'MD, Logistics Pro',           quote: 'Within 3 months of joining I had 8 referrals. The ROI is unmistakable. Every business owner should be here.' },
  { name: 'Priya Shankar',   role: 'Co-founder, GreenBuild',      quote: 'A community that truly cares about your success. Busi Hunt meetings are the highlight of my professional month.' },
  { name: 'Suresh Babu',     role: 'Partner, Finance Advisory',   quote: 'Real people, real conversations, real results. I recommend Busi Hunt to every serious professional I meet.' },
]

function TestimonialChip({ name, role, quote }: { name: string; role: string; quote: string }) {
  return (
    <div className="flex-shrink-0 w-80 bg-white/10 border border-white/15 rounded-2xl p-6 mx-3">
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={11} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="font-inter text-white/80 text-sm leading-relaxed italic mb-4">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="font-poppins font-semibold text-white text-sm">{name}</p>
        <p className="font-inter text-xs text-white/40 mt-0.5">{role}</p>
      </div>
    </div>
  )
}

export default function MarqueeTestimonialsV2() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] dot-grid" />

      <div className="container-tight relative z-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="section-label mb-3">Member Stories</p>
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white">
              What Our Members <span className="gradient-text">Say</span>
            </h2>
          </div>
          <p className="font-inter text-white/50 text-sm max-w-xs text-right hidden md:block">
            Real professionals. Real growth. Real testimonials.
          </p>
        </motion.div>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="relative overflow-hidden mb-4">
        <div className="flex animate-marquee-left">
          {doubled.map((t, i) => (
            <TestimonialChip key={i} {...t} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee-right">
          {[...doubled].reverse().map((t, i) => (
            <TestimonialChip key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
