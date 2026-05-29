'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const teamImages = [
  '/team/anub.png',
  '/team/arunkumar.png',
  '/team/bathmaja.png',
  '/team/devaraj.png',
  '/team/duraikannu.png',
  '/team/hena.png',
  '/team/karthiclk.png',
  '/team/madhurai.png',
  '/team/murugan.png',
  '/team/murugann.png',
  '/team/naveen.png',
  '/team/pravin.png',
  '/team/pravindj.png',
  '/team/preethi.png',
  '/team/sadam.png',
  '/team/sakkarai.png',
  '/team/sathishkumar.png',
  '/team/shanmugam.png',
  '/team/shiva.png',
  '/team/sundaramorrthy.png',
  '/team/suthakar.png',
  '/team/thanigaivelan.png',
  '/team/thiyagu.png',
  '/team/vairamani.png',
]

export default function TeamPageContent() {
  return (
    <>
      {/* Heading + Team Grid */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Our People</p>
            <h2 className="section-title">
              Meet Our <span className="gradient-text">Team Members</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 lg:gap-5">
            {teamImages.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="group relative w-full aspect-square rounded-2xl overflow-hidden ring-2 ring-surface hover:ring-red-cta transition-all duration-300 shadow-card"
              >
                <Image
                  src={src}
                  alt="Team member"
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-white">
        <div className="container-tight">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-hero rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10 dot-grid-navy" />
            <div className="relative z-10">
              <p className="section-label mb-4">Join the Team</p>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-4">
                Passionate About Building Communities?
              </h2>
              <p className="font-inter text-white/70 text-lg mb-8 max-w-xl mx-auto">
                We&apos;re always looking for passionate community builders, event organizers, and business development professionals to join the Busi Hunt family.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get in Touch <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
