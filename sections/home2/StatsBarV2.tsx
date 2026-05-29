'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '100+',  label: 'Active Members'   },
  { value: '2',     label: 'City Chapters'     },
  { value: '50+',   label: 'Events Every Year' },
  { value: '5+',    label: 'Years of Growth'   },
]

export default function StatsBarV2() {
  return (
    <section className="bg-red-cta py-16">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/20 rounded-2xl overflow-hidden">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-red-cta px-8 py-10 text-center"
            >
              <div className="font-poppins font-bold text-5xl md:text-6xl text-white leading-none mb-2">
                {value}
              </div>
              <div className="font-inter text-sm text-white/70 uppercase tracking-widest">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
