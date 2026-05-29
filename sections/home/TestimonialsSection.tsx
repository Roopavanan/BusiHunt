'use client'

import { motion } from 'framer-motion'
import { testimonials } from '@/data/testimonials'
import TestimonialCard from '@/components/ui/TestimonialCard'
import SectionHeader from '@/components/ui/SectionHeader'

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container-tight">
        <SectionHeader
          label="Member Stories"
          title="What Our Members <span class='gradient-text'>Say</span>"
          subtitle="Real stories from real business people whose lives changed through the power of the Busi Hunt network."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
