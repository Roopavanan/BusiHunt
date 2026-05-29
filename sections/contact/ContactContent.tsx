'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, Send, CheckCircle2 } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@busihunt.com',
    href: 'mailto:hello@busihunt.com',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: MapPin,
    label: 'Our Chapters',
    value: 'Chennai & Pondicherry, Tamil Nadu',
    href: '#',
  },
]

const social = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
]

const inquiryTypes = [
  'Membership Inquiry',
  'Event Partnership',
  'Chapter Information',
  'Speaker/Sponsor Opportunity',
  'Media & Press',
  'General Question',
]

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiry: '',
    message: '',
    chapter: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Main Contact Section */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="section-label mb-4">Get in Touch</p>
                <h2 className="section-title mb-4 text-3xl">
                  We&apos;d Love to<br />Hear From You
                </h2>
                <p className="font-inter text-muted text-base leading-relaxed">
                  Whether you have a quick question or want to explore a partnership, our team is here and ready to help. We aim to respond within 24 business hours.
                </p>
              </motion.div>

              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="space-y-5"
              >
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 bg-red-soft rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-red-cta transition-colors duration-300">
                      <Icon size={18} className="text-red-cta group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-muted">{label}</p>
                      <p className="font-inter font-medium text-navy text-sm mt-0.5 group-hover:text-red-cta transition-colors">{value}</p>
                    </div>
                  </a>
                ))}
              </motion.div>

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <p className="font-poppins font-semibold text-navy text-sm mb-4">Follow Busi Hunt</p>
                <div className="flex gap-3">
                  {social.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 bg-surface hover:bg-red-cta rounded-full flex items-center justify-center text-muted hover:text-white transition-all duration-300"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Chapter offices */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="space-y-4"
              >
                {[
                  { city: 'Chennai', address: 'Anna Salai, Chennai — 600002', emoji: '🏙️' },
                  { city: 'Pondicherry', address: 'White Town, Pondicherry — 605001', emoji: '🌊' },
                ].map(({ city, address, emoji }) => (
                  <div key={city} className="flex items-start gap-3 p-4 bg-surface rounded-xl">
                    <span className="text-xl">{emoji}</span>
                    <div>
                      <p className="font-poppins font-semibold text-navy text-sm">{city} Chapter</p>
                      <p className="font-inter text-xs text-muted mt-0.5">{address}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl border border-gray-100 shadow-card-hover p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 size={32} className="text-green-500" />
                    </div>
                    <h3 className="font-poppins font-bold text-navy text-2xl mb-3">Message Sent!</h3>
                    <p className="font-inter text-muted text-base">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', company: '', inquiry: '', message: '', chapter: '' }) }}
                      className="mt-6 btn-navy inline-block"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-poppins font-bold text-navy text-xl mb-6">Send Us a Message</h3>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter placeholder-gray-300 focus:outline-none focus:border-navy transition-colors"
                        />
                      </div>
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter placeholder-gray-300 focus:outline-none focus:border-navy transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter placeholder-gray-300 focus:outline-none focus:border-navy transition-colors"
                        />
                      </div>
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Your company name"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter placeholder-gray-300 focus:outline-none focus:border-navy transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Inquiry Type *
                        </label>
                        <select
                          name="inquiry"
                          required
                          value={form.inquiry}
                          onChange={handleChange}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter focus:outline-none focus:border-navy transition-colors bg-white"
                        >
                          <option value="">Select inquiry type</option>
                          {inquiryTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                          Preferred Chapter
                        </label>
                        <select
                          name="chapter"
                          value={form.chapter}
                          onChange={handleChange}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter focus:outline-none focus:border-navy transition-colors bg-white"
                        >
                          <option value="">Select chapter</option>
                          <option value="Chennai">Chennai Chapter</option>
                          <option value="Pondicherry">Pondicherry Chapter</option>
                          <option value="Both">Both Chapters</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-inter text-xs font-medium text-muted uppercase tracking-wider mb-1.5 block">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about yourself and how we can help..."
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-navy text-sm font-inter placeholder-gray-300 focus:outline-none focus:border-navy transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-primary flex items-center justify-center gap-2 py-4"
                    >
                      Send Message
                      <Send size={16} />
                    </button>

                    <p className="font-inter text-xs text-muted text-center">
                      We respect your privacy. Your information will never be shared.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-0 bg-surface">
        <div className="container-tight py-12">
          <div className="text-center mb-8">
            <p className="section-label mb-2">Find Us</p>
            <h2 className="font-poppins font-bold text-2xl text-navy">Our Chapter Locations</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { city: 'Chennai Chapter', address: 'Anna Salai, Chennai — 600002, Tamil Nadu', emoji: '🏙️' },
              { city: 'Pondicherry Chapter', address: 'White Town, Pondicherry — 605001', emoji: '🌊' },
            ].map(({ city, address, emoji }) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl overflow-hidden shadow-card"
              >
                {/* Map placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-navy/10 to-navy/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-3">{emoji}</div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">Map Placeholder</p>
                  </div>
                  <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-t-3xl m-3" />
                </div>
                <div className="p-5">
                  <h3 className="font-poppins font-semibold text-navy text-base">{city}</h3>
                  <p className="font-inter text-sm text-muted mt-1 flex items-center gap-2">
                    <MapPin size={13} className="text-red-cta" /> {address}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Inquiry CTA */}
      <section className="py-16 bg-white">
        <div className="container-tight max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-hero rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-[0.06] dot-grid-sm" />
            <div className="relative z-10">
              <p className="section-label mb-4">Business Partnership</p>
              <h2 className="font-poppins font-bold text-3xl text-white mb-4">
                Looking to Sponsor or Partner?
              </h2>
              <p className="font-inter text-white/70 text-base mb-8 max-w-lg mx-auto">
                Reach 2,500+ high-value business professionals through Busi Hunt events. Explore our partnership and sponsorship opportunities.
              </p>
              <a
                href="mailto:partnerships@busihunt.com"
                className="inline-flex items-center gap-2 bg-white text-navy font-poppins font-semibold px-7 py-3 rounded-full hover:bg-red-cta hover:text-white transition-all duration-300"
              >
                <Mail size={16} />
                Email Our Partnerships Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
