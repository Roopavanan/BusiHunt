'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface StatCardProps {
  value: string
  label: string
  icon?: React.ReactNode
  light?: boolean
}

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    const startTime = performance.now()
    const update = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  }, [target, duration, start])
  return count
}

export default function StatCard({ value, label, icon, light = false }: StatCardProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const numericValue = parseInt(value.replace(/\D/g, ''), 10) || 0
  const suffix = value.replace(/[0-9]/g, '')
  const count = useCountUp(numericValue, 1800, inView)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col items-center text-center p-6 rounded-2xl ${
        light
          ? 'bg-white/10 border border-white/20 backdrop-blur-sm'
          : 'bg-white shadow-card hover:shadow-card-hover'
      } transition-all duration-300`}
    >
      {icon && (
        <div className={`mb-3 p-3 rounded-full ${light ? 'bg-white/15' : 'bg-red-soft'}`}>
          <div className={light ? 'text-white' : 'text-red-cta'}>{icon}</div>
        </div>
      )}
      <div className={`font-poppins font-bold text-4xl md:text-5xl ${light ? 'text-white' : 'text-navy'}`}>
        {inView ? `${count}${suffix}` : `0${suffix}`}
      </div>
      <div className={`font-inter text-sm mt-1 ${light ? 'text-white/70' : 'text-muted'}`}>{label}</div>
    </motion.div>
  )
}
