'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Linkedin, Twitter } from 'lucide-react'

interface TeamMember {
  name: string
  role: string
  image: string
  linkedin?: string
  twitter?: string
  bio?: string
}

export default function TeamCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-card hover:shadow-card-hover transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-surface">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Social links */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-navy hover:bg-red-cta hover:text-white transition-colors"
              aria-label={`${member.name} LinkedIn`}
            >
              <Linkedin size={14} />
            </a>
          )}
          {member.twitter && (
            <a
              href={member.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-navy hover:bg-red-cta hover:text-white transition-colors"
              aria-label={`${member.name} Twitter`}
            >
              <Twitter size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-poppins font-semibold text-navy text-lg">{member.name}</h3>
        <p className="font-mono text-xs uppercase tracking-wider text-red-cta mt-0.5">{member.role}</p>
        {member.bio && (
          <p className="font-inter text-sm text-muted mt-2 leading-relaxed line-clamp-2">{member.bio}</p>
        )}
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-navy via-red-cta to-navy-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
    </motion.div>
  )
}
