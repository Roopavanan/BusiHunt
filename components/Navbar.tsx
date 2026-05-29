'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'

type DropdownItem = { label: string; href: string; desc?: string }

type NavItem = {
  label: string
  href?: string
  dropdown?: DropdownItem[]
}

const navItems: NavItem[] = [
  {
    label: 'Home',
    dropdown: [
      { label: 'Home',   href: '/',       desc: 'Main homepage'   },
      { label: 'Home 2', href: '/home-2', desc: 'Version 2 layout' },
    ],
  },
  {
    label: 'About',
    dropdown: [
      { label: 'About Us', href: '/about', desc: 'Our story, vision & mission' },
      { label: 'About Director', href: '/about/director', desc: 'Meet our leadership' },
    ],
  },
  {
    label: 'Chapter',
    dropdown: [
      { label: 'Chennai Chapter', href: '/chapter/chennai', desc: 'Connect in Chennai' },
      { label: 'Pondicherry Chapter', href: '/chapter/pondicherry', desc: 'Connect in Pondicherry' },
    ],
  },
  { label: 'Team', href: '/team' },
  { label: 'How to Join', href: '/how-to-join' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const pathname = usePathname()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(label)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150)
  }

  const isActive = (item: NavItem) => {
    if (item.href) return pathname === item.href
    return item.dropdown?.some((d) => pathname === d.href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-tight flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="relative w-10 h-10">
            <Image
              src="/logo.png"
              alt="Busi Hunt"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`font-poppins font-bold text-xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'}`}>
              BUSI HUNT
            </span>
            <span className={`font-mono text-[9px] uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled ? 'text-muted' : 'text-white/70'}`}>
              Business Network
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
              onMouseLeave={item.dropdown ? handleMouseLeave : undefined}
            >
              {item.href ? (
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full font-inter font-medium text-sm transition-all duration-200 ${
                    isActive(item)
                      ? scrolled
                        ? 'text-red-cta bg-red-soft'
                        : 'text-white bg-white/15'
                      : scrolled
                      ? 'text-navy hover:text-red-cta hover:bg-surface'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  className={`flex items-center gap-1 px-4 py-2 rounded-full font-inter font-medium text-sm transition-all duration-200 ${
                    isActive(item)
                      ? scrolled
                        ? 'text-red-cta bg-red-soft'
                        : 'text-white bg-white/15'
                      : scrolled
                      ? 'text-navy hover:text-red-cta hover:bg-surface'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                  />
                </button>
              )}

              {/* Dropdown */}
              {item.dropdown && (
                <AnimatePresence>
                  {activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-glass border border-gray-100 overflow-hidden"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="p-2">
                        {item.dropdown.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex flex-col px-4 py-3 rounded-xl hover:bg-surface transition-colors duration-150 group"
                          >
                            <span className="font-poppins font-semibold text-navy text-sm group-hover:text-red-cta transition-colors">
                              {child.label}
                            </span>
                            {child.desc && (
                              <span className="text-muted text-xs mt-0.5 font-inter">{child.desc}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/how-to-join"
            className={`hidden lg:flex items-center gap-2 font-poppins font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-red-cta text-white hover:bg-red-hover shadow-red hover:-translate-y-0.5'
                : 'bg-white text-navy hover:bg-red-soft'
            }`}
          >
            Join Now
            <ArrowRight size={14} />
          </Link>

          <button
            type="button"
            className={`lg:hidden p-2 rounded-xl transition-colors duration-200 ${
              scrolled ? 'text-navy hover:bg-surface' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container-tight py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-inter font-medium text-sm transition-colors ${
                        pathname === item.href ? 'bg-red-soft text-red-cta' : 'text-navy hover:bg-surface'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-inter font-medium text-sm text-navy hover:bg-surface transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${mobileExpanded === item.label ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 mt-1 space-y-1 overflow-hidden"
                          >
                            {item.dropdown?.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`block px-4 py-2.5 rounded-xl text-sm font-inter transition-colors ${
                                  pathname === child.href ? 'bg-red-soft text-red-cta font-medium' : 'text-muted hover:bg-surface hover:text-navy'
                                }`}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}

              <div className="pt-3 border-t border-gray-100">
                <Link
                  href="/how-to-join"
                  className="flex items-center justify-center gap-2 w-full bg-red-cta text-white font-poppins font-semibold text-sm px-5 py-3 rounded-full hover:bg-red-hover transition-colors"
                >
                  Join Busi Hunt
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
