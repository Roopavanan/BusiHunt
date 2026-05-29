'use client'

import { motion } from 'framer-motion'
import { Users, Calendar, Building2, Trophy } from 'lucide-react'
import StatCard from '@/components/ui/StatCard'

const stats = [
  { value: '2500+', label: 'Active Members', icon: <Users size={20} /> },
  { value: '50+', label: 'Events Per Year', icon: <Calendar size={20} /> },
  { value: '2', label: 'Active Chapters', icon: <Building2 size={20} /> },
  { value: '5+', label: 'Years of Impact', icon: <Trophy size={20} /> },
]

export default function StatsSection() {
  return (
    <section className="py-20 bg-navy">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">By the Numbers</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white">
            A Community That Speaks Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <StatCard value={stat.value} label={stat.label} icon={stat.icon} light />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
