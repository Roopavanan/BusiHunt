'use client'

import { motion } from 'framer-motion'
import {
  Users, Lightbulb, Handshake, Globe2, GraduationCap,
  Network, Eye, Star, ArrowRight, CheckCircle2,
  Calendar, BookOpen, TrendingUp, MessageSquare,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

/* ── Data ── */

const offerings = [
  {
    number: '01',
    icon: Calendar,
    title: 'Networking Events',
    description:
      'Exclusive gatherings that provide a platform for members to connect, share ideas, and forge partnerships across industries.',
  },
  {
    number: '02',
    icon: BookOpen,
    title: 'Knowledge-Sharing Sessions',
    description:
      'Workshops and webinars led by industry experts, designed to keep our community informed and ahead of the curve.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Mentorship Programs',
    description:
      'Tailored guidance from seasoned professionals, aimed at nurturing the next generation of leaders and innovators.',
  },
  {
    number: '04',
    icon: Globe2,
    title: 'Online Community Platform',
    description:
      'A vibrant online forum for continuous learning, collaboration, and engagement with peers across the globe.',
  },
]

const philosophy = [
  {
    icon: TrendingUp,
    title: 'Empowerment',
    description:
      'Equipping our members with the tools, resources, and opportunities to excel in their respective fields.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'Encouraging the exchange of ideas and fostering an environment where creativity and innovation can flourish.',
  },
  {
    icon: Handshake,
    title: 'Collaboration',
    description:
      'Cultivating a culture of mutual support, where members collaborate, share insights, and help one another achieve their goals.',
  },
]

const reviews = [
  {
    name: 'Rajesh Kumar',
    role: 'Entrepreneur',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    quote:
      'As an entrepreneur, I found Busihunt to be a game-changer for my textile business. The networking events introduced me to invaluable contacts, while the mentorship program provided insights that significantly improved my operational strategies.',
  },
  {
    name: 'Anitha Reddy',
    role: 'Founder & CEO, ITNOW',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    quote:
      'Joining Busihunt has opened new avenues for my IT startup. The knowledge-sharing sessions, led by industry veterans, have been enlightening, helping us stay ahead in the fast-paced tech world. Highly recommended for anyone looking to scale their business.',
  },
  {
    name: 'Lakshmi Priya',
    role: 'Organic Farming Venture',
    image: 'https://randomuser.me/api/portraits/women/62.jpg',
    quote:
      'Busihunt has been a cornerstone for the growth of my organic farming venture. The mentorship program has been invaluable, offering personalized advice that helped me navigate challenges effectively. Being part of Busihunt means being part of a community committed to mutual success.',
  },
]

const helpItems = [
  {
    icon: Network,
    title: 'Networking Opportunities',
    subtitle: 'Connect with Like-minded Professionals',
    description:
      'Our exclusive networking events and online community platform offer unparalleled opportunities to meet, connect with, and learn from other business owners and professionals across diverse industries and regions.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Sharing',
    subtitle: 'Stay Ahead of Industry Trends',
    description:
      'Through our knowledge-sharing sessions, webinars, and workshops led by industry experts and seasoned entrepreneurs, you gain access to cutting-edge insights, trends, and strategies.',
  },
  {
    icon: GraduationCap,
    title: 'Personal & Professional Development',
    subtitle: 'Grow Your Skill Set',
    description:
      'Beyond business growth, we offer opportunities for personal and professional development. Enhancing your leadership, communication, and strategic thinking skills can have a profound impact on your business\'s success.',
  },
  {
    icon: Users,
    title: 'Mentorship Programs',
    subtitle: 'Receive Tailored Guidance and Support',
    description:
      'Our mentorship programs connect you with experienced mentors who provide personalized advice, feedback, and strategies to overcome challenges and capitalize on opportunities.',
  },
  {
    icon: Globe2,
    title: 'Global Community',
    subtitle: 'Leverage a World of Expertise',
    description:
      'Being part of our global community means you have access to a diverse range of perspectives, experiences, and expertise — inspiring new ideas and opportunities for cross-cultural collaborations.',
  },
  {
    icon: Eye,
    title: 'Visibility & Branding',
    subtitle: 'Increase Your Visibility',
    description:
      'Through participation in Busihunt events and features on our platform, you can significantly enhance your brand\'s visibility and elevate your profile among potential clients and partners.',
  },
]

/* ── Component ── */

export default function AboutContent() {
  return (
    <>
      {/* ── Welcome Intro ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-label mb-4">Welcome to Busi Hunt</p>
              <h2 className="section-title mb-6">
                Where Business Growth{' '}
                <span className="gradient-text">Beats Strong</span>
              </h2>
              <div className="space-y-4 font-inter text-muted text-base leading-relaxed">
                <p>
                  Welcome to Busihunt, where the heart of business growth beats strong and the future of professional networking unfolds. At the core of our mission lies a simple, yet powerful vision: to catalyze professional growth and innovation by connecting minds and creating opportunities.
                </p>
                <p>
                  Busihunt is not just a platform — it&apos;s a community where ambition meets action, diversity fuels innovation, and connections evolve into collaborations.
                </p>
                <p>
                  Founded on the principle that collective wisdom and shared experiences are the keys to individual success, Busihunt has emerged as a dynamic hub for professionals seeking to expand their networks, share insights, and explore new horizons.
                </p>
                <p>
                  Our community is a mosaic of entrepreneurs, executives, thought leaders, and pioneers, each bringing unique perspectives and valuable expertise to the table.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="bg-gradient-hero rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 dot-grid-sm" />
                <div className="relative z-10">
                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { value: '100+', label: 'Active Members' },
                      { value: '50+', label: 'Events / Year' },
                      { value: '2', label: 'City Chapters' },
                      { value: '18+', label: 'Years Experience' },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center bg-white/10 rounded-2xl py-6">
                        <div className="font-poppins font-bold text-3xl text-white">{stat.value}</div>
                        <div className="font-inter text-xs text-white/60 uppercase tracking-wider mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="font-inter text-sm text-white/50 text-center mt-5">
                    And growing stronger every month.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Journey ── */}
      <section className="py-24 bg-surface">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-label mb-3">Our Journey</p>
              <h2 className="section-title mb-5">
                From Observation to{' '}
                <span className="gradient-text">Action</span>
              </h2>
              <p className="font-inter text-muted text-base leading-relaxed mb-6">
                Our journey began with a simple observation: in a world teeming with talent and ideas, the bridge between potential and achievement is often forged through collaboration and shared knowledge.
              </p>
              <p className="font-inter text-muted text-base leading-relaxed">
                This realization sparked the creation of Busihunt — a forum designed to facilitate these connections and empower professionals to reach their fullest potential. What started as an idea has grown into a thriving community that continues to expand its impact across cities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4"
            >
              {[
                { step: '01', title: 'Observed the Gap', desc: 'Recognized the lack of meaningful, outcome-driven business networking in the region.' },
                { step: '02', title: 'Built the Community', desc: 'Created Busihunt as a platform where professionals and entrepreneurs could truly connect.' },
                { step: '03', title: 'Grew the Network', desc: 'Expanded to multiple cities with active chapters, events, and a thriving member base.' },
                { step: '04', title: 'Driving Impact', desc: 'Empowering members with networking, mentorship, and knowledge-sharing every single day.' },
              ].map(({ step, title, desc }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 bg-white rounded-2xl p-5 shadow-card"
                >
                  <div className="w-10 h-10 bg-red-cta rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-xs font-bold text-white">{step}</span>
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-navy text-sm mb-0.5">{title}</h4>
                    <p className="font-inter text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Offerings ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="text-center mb-14">
            <motion.p className="section-label mb-3" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              What We Offer
            </motion.p>
            <motion.h2 className="section-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
              Our <span className="gradient-text">Offerings</span>
            </motion.h2>
            <motion.p className="section-subtitle mx-auto mt-4" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              A range of services and opportunities designed to enrich the professional lives of our members.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offerings.map(({ number, icon: Icon, title, description }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-surface hover:bg-white rounded-2xl p-7 transition-all duration-300 hover:shadow-card border border-transparent hover:border-red-soft"
              >
                <span className="absolute top-5 right-5 font-poppins font-bold text-4xl text-navy/5 group-hover:text-red-cta/10 transition-colors leading-none select-none">
                  {number}
                </span>
                <div className="w-12 h-12 bg-red-soft group-hover:bg-red-cta rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon size={22} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-poppins font-semibold text-navy text-base mb-2">{title}</h3>
                <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Philosophy ── */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] dot-grid" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-cta/15 rounded-full blur-3xl" />

        <div className="container-tight relative z-10">
          <div className="text-center mb-14">
            <motion.p className="section-label mb-3" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Our Beliefs
            </motion.p>
            <motion.h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
              Our <span className="gradient-text">Philosophy</span>
            </motion.h2>
            <motion.p className="font-inter text-white/60 text-lg mt-4 max-w-2xl mx-auto" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              At Busihunt, we believe in the power of community. Our philosophy is built on three pillars that guide everything we do.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {philosophy.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group bg-white/8 backdrop-blur-sm border border-white/15 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-red-cta/20 group-hover:bg-red-cta rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon size={26} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="font-mono text-xs uppercase tracking-widest text-red-cta mb-2">Pillar {String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-poppins font-bold text-white text-xl mb-3">{title}</h3>
                <p className="font-inter text-white/60 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>

          {/* Join Us CTA within philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 bg-white/10 border border-white/20 rounded-3xl p-8 lg:p-10 text-center"
          >
            <h3 className="font-poppins font-bold text-2xl text-white mb-3">Join Us</h3>
            <p className="font-inter text-white/60 text-base leading-relaxed max-w-2xl mx-auto mb-7">
              At Busihunt, your next opportunity is just a connection away. Whether you&apos;re looking to grow your business, expand your professional network, or simply engage with like-minded individuals, you&apos;ll find a welcoming community ready to support you. Together, let&apos;s shape the future of business.
            </p>
            <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
              Join Us Today <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-24 bg-surface">
        <div className="container-tight">
          <div className="text-center mb-14">
            <motion.p className="section-label mb-3" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Feedback &amp; Reviews
            </motion.p>
            <motion.h2 className="section-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              Hear from Our Happy{' '}
              <span className="gradient-text">Members</span>
            </motion.h2>
            <motion.p className="section-subtitle mx-auto mt-4" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              Hear from our learners and networking nomads who&apos;ve transformed their business journeys with Busihunt.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map(({ name, role, image, quote }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.13 }}
                className="relative bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-50"
              >
                {/* Quote decoration */}
                <div className="absolute -top-4 left-6 w-8 h-8 bg-red-cta rounded-full flex items-center justify-center shadow-red">
                  <MessageSquare size={14} className="text-white" />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4 pt-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={13} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="font-inter text-navy/75 text-sm leading-relaxed italic mb-6 flex-1">
                  &ldquo;{quote}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-red-soft">
                    <Image src={image} alt={name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-poppins font-semibold text-navy text-sm">{name}</p>
                    <p className="font-inter text-xs text-muted">{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How Joining Us Will Help You ── */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="text-center mb-14">
            <motion.p className="section-label mb-3" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Member Value
            </motion.p>
            <motion.h2 className="section-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              How Joining Us Will{' '}
              <span className="gradient-text">Help You</span>
            </motion.h2>
            <motion.p className="section-subtitle mx-auto mt-4" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              At Busihunt, we are dedicated to empowering business owners and professionals to achieve their growth ambitions.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {helpItems.map(({ icon: Icon, title, subtitle, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="group bg-surface hover:bg-white rounded-2xl p-7 transition-all duration-300 hover:shadow-card border border-transparent hover:border-red-soft"
              >
                <div className="w-12 h-12 bg-red-soft group-hover:bg-red-cta rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon size={21} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-poppins font-bold text-navy text-base mb-1 group-hover:text-red-cta transition-colors">
                  {title}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-3">{subtitle}</p>
                <p className="font-inter text-muted text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 bg-surface rounded-3xl p-8 lg:p-10 border border-gray-100"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  {[CheckCircle2, CheckCircle2, CheckCircle2].map((Icon, j) => (
                    <Icon key={j} size={16} className="text-red-cta" />
                  ))}
                </div>
                <p className="font-inter text-navy/80 text-base leading-relaxed">
                  At Busihunt, we believe in the power of community, collaboration, and continuous learning. Our goal is to provide you with the support, connections, and resources needed to grow your business and achieve your professional aspirations.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 lg:justify-end">
                <Link href="/how-to-join" className="btn-primary inline-flex items-center gap-2">
                  Join Busi Hunt <ArrowRight size={16} />
                </Link>
                <Link href="/about/director" className="btn-navy inline-flex items-center gap-2">
                  Meet Our Director
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
