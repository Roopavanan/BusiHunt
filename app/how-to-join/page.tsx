'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight, ArrowRight } from 'lucide-react'
import HowToJoinContent from '@/sections/howToJoin/HowToJoinContent'

export default function HowToJoinPage() {
  return (
    <>
      {/* Custom hero with image */}
      <section className="relative bg-gradient-hero pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10 dot-grid" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-cta/10 rounded-full blur-3xl" />

        <div className="container-tight relative z-10">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <Link href="/" className="font-inter text-xs text-white/50 hover:text-white/80 transition-colors">Home</Link>
            <ChevronRight size={12} className="text-white/30" />
            <span className="font-inter text-xs text-white/80">How to Join</span>
          </motion.nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="section-label mb-4"
              >
                Membership
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-5"
              >
                Become a Part of the Fastest Business Network
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-inter text-lg text-white/70 leading-relaxed max-w-xl mb-8"
              >
                Joining us is easy. Three simple steps stand between you and the most powerful professional community.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Join Us <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>

            {/* Right: banner image */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden aspect-video shadow-card"
            >
              <Image
                src="/join/banner.png"
                alt="Join Busi Hunt"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <HowToJoinContent />
    </>
  )
}
