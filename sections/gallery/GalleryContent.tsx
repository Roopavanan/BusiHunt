'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ZoomIn, MapPin, Calendar } from 'lucide-react'
import { galleryImages, galleryCategories } from '@/data/gallery'

export default function GalleryContent() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [lightboxData, setLightboxData] = useState<{ alt: string; event?: string; chapter?: string } | null>(null)

  const filtered = galleryImages.filter((img) => {
    if (activeFilter === 'All') return true
    return img.category === activeFilter
  })

  const openLightbox = (src: string, data: { alt: string; event?: string; chapter?: string }) => {
    setLightboxImage(src)
    setLightboxData(data)
  }

  return (
    <>
      {/* Gallery */}
      <section className="py-24 bg-white">
        <div className="container-tight">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full font-inter font-medium text-sm transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-surface text-muted hover:bg-red-soft hover:text-red-cta'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
            >
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative overflow-hidden rounded-2xl break-inside-avoid group cursor-zoom-in ${
                    img.size === 'lg' ? 'aspect-square' : img.size === 'md' ? 'aspect-video' : 'aspect-[4/3]'
                  }`}
                  onClick={() => openLightbox(img.src, { alt: img.alt, event: img.event, chapter: img.chapter })}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/50 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn
                      size={28}
                      className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100"
                    />
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {img.event && (
                      <p className="font-poppins font-semibold text-white text-sm">{img.event}</p>
                    )}
                    <div className="flex items-center gap-3 mt-1">
                      {img.chapter && (
                        <span className="flex items-center gap-1 font-mono text-xs text-white/70 uppercase tracking-wide">
                          <MapPin size={10} /> {img.chapter}
                        </span>
                      )}
                      <span className="font-mono text-xs text-red-cta uppercase tracking-wider">{img.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted font-inter">
              No images found for this category.
            </div>
          )}
        </div>
      </section>

      {/* Events Summary */}
      <section className="py-16 bg-surface">
        <div className="container-tight">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '50+', label: 'Events Captured' },
              { value: '200+', label: 'Gallery Photos' },
              { value: '2', label: 'Chapters' },
              { value: '5+', label: 'Years of Memories' },
            ].map(({ value, label }) => (
              <div key={label} className="bg-white rounded-2xl p-6 text-center shadow-card">
                <div className="font-poppins font-bold text-3xl text-navy">{value}</div>
                <div className="font-inter text-sm text-muted mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[70vh]">
                <Image
                  src={lightboxImage}
                  alt={lightboxData?.alt || ''}
                  fill
                  className="object-contain"
                />
              </div>

              {lightboxData && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/90 to-transparent p-6">
                  {lightboxData.event && (
                    <p className="font-poppins font-semibold text-white text-lg">{lightboxData.event}</p>
                  )}
                  <div className="flex items-center gap-4 mt-1">
                    {lightboxData.chapter && (
                      <span className="flex items-center gap-1 font-inter text-sm text-white/60">
                        <MapPin size={12} /> {lightboxData.chapter}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/15 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
