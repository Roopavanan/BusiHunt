import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, ArrowRight } from 'lucide-react'

const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'About Director', href: '/about/director' },
    { label: 'Team', href: '/team' },
    { label: 'Gallery', href: '/gallery' },
  ],
  chapters: [
    { label: 'Chennai Chapter', href: '/chapter/chennai' },
    { label: 'Pondicherry Chapter', href: '/chapter/pondicherry' },
    { label: 'How to Join', href: '/how-to-join' },
    { label: 'Contact Us', href: '/contact' },
  ],
  social: [
    { label: 'LinkedIn', href: '#', icon: Linkedin },
    { label: 'Twitter', href: '#', icon: Twitter },
    { label: 'Instagram', href: '#', icon: Instagram },
    { label: 'Facebook', href: '#', icon: Facebook },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Newsletter Banner */}
      <div className="bg-navy-accent border-b border-white/10">
        <div className="container-tight py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-red-cta mb-1">Stay Connected</p>
            <h3 className="font-poppins font-bold text-xl text-white">
              Get the latest networking events & updates
            </h3>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 bg-white/10 border border-white/20 text-white placeholder-white/50 px-4 py-3 rounded-full text-sm font-inter focus:outline-none focus:border-red-cta transition-colors"
            />
            <button className="bg-red-cta hover:bg-red-hover text-white px-6 py-3 rounded-full font-poppins font-semibold text-sm transition-all duration-300 flex items-center gap-2 flex-shrink-0 hover:-translate-y-0.5">
              Subscribe
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-tight py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="Busi Hunt" fill className="object-contain" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-poppins font-bold text-xl text-white tracking-tight">BUSI HUNT</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">Business Network</span>
              </div>
            </Link>
            <p className="font-inter text-sm text-white/60 leading-relaxed mb-6">
              A premium business networking community connecting entrepreneurs, executives, and professionals across cities.
            </p>
            <div className="flex gap-3">
              {footerLinks.social.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-red-cta rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-inter text-sm text-white/60 hover:text-white transition-colors duration-200 animated-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Chapters */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5">Chapters</h4>
            <ul className="space-y-3">
              {footerLinks.chapters.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-inter text-sm text-white/60 hover:text-white transition-colors duration-200 animated-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-red-cta flex-shrink-0 mt-0.5" />
                <span className="font-inter text-sm text-white/60 leading-relaxed">
                  Chennai & Pondicherry,<br />Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-red-cta flex-shrink-0" />
                <a href="tel:+919876543210" className="font-inter text-sm text-white/60 hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-red-cta flex-shrink-0" />
                <a href="mailto:hello@busihunt.com" className="font-inter text-sm text-white/60 hover:text-white transition-colors">
                  hello@busihunt.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-tight py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-xs text-white/40">
            © {new Date().getFullYear()} Busi Hunt. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-inter text-xs text-white/40 hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="font-inter text-xs text-white/40 hover:text-white/70 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
