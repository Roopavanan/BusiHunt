'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Quote } from 'lucide-react'

interface Testimonial {
  name: string
  role: string
  company: string
  image: string
  quote: string
  chapter: string
}

export default function TestimonialCard({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col gap-5 border border-gray-50"
    >
      {/* Quote icon */}
      <div className="absolute -top-4 left-6 w-8 h-8 bg-red-cta rounded-full flex items-center justify-center shadow-red">
        <Quote size={14} className="text-white" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 pt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-amber-400 text-sm">★</span>
        ))}
      </div>

      <p className="font-inter text-navy/80 text-sm leading-relaxed flex-1 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-red-soft">
          <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
        </div>
        <div>
          <p className="font-poppins font-semibold text-navy text-sm">{testimonial.name}</p>
          <p className="font-inter text-xs text-muted">{testimonial.role} · {testimonial.company}</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-red-cta mt-0.5">{testimonial.chapter}</p>
        </div>
      </div>
    </motion.div>
  )
}
