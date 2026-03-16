'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const galleryImages = [
  'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80',
  'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
  'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80',
  'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80',
  'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80',
  'https://images.unsplash.com/photo-1597044768535-0949023a8f45?w=800&q=80',
]

const Gallery = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-yellow text-xs font-bold tracking-widest uppercase mb-4 block">Instagram Shop</span>
          <h2 className="text-5xl font-black italic tracking-tighter mb-4">GLOW IN <span className="text-brand-yellow">ACTION</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">Tag your fit with #GGGStore to get featured in our global community gallery.</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden glassmorphism p-2 group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src={src}
                  alt={`Gallery ${i}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button className="px-6 py-2 bg-brand-yellow text-brand-black font-bold rounded-full">
                     Shop Look
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
