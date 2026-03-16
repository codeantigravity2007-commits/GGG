'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Image from 'next/image'

const reviews = [
  {
    name: 'Sarah J.',
    role: 'Sneakerhead',
    content: 'The GGG collection is unlike anything I have seen. The quality of the Chiselled Mid is top-tier. Customer service was also super responsive!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
  },
  {
    name: 'Marcus K.',
    role: 'Verified Buyer',
    content: 'Fast shipping and 100% authentic. The real-time order tracking made me feel very secure about my purchase. Highly recommended.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80'
  },
  {
    name: 'Elena R.',
    role: 'Style Blogger',
    content: 'GGG is my new go-to for drops. The interface is so smooth and the curation is perfect. My Air Force 1s arrived in perfect condition.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
  }
]

const Reviews = () => {
  return (
    <section className="py-24 px-6 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black italic tracking-tighter mb-4">CLIENT <span className="text-brand-yellow">GLOW</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">See why thousands of sneakerheads choose GGG for their premium collections.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 glassmorphism rounded-[32px] relative group border border-white/5 hover:border-brand-yellow/20 transition-all"
            >
              <Quote className="absolute top-8 right-8 text-brand-yellow/10 group-hover:text-brand-yellow/20 transition-colors" size={60} />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-yellow text-brand-yellow" />
                ))}
              </div>

              <p className="text-lg text-white/80 leading-relaxed mb-8 relative z-10 italic">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-yellow/20">
                  <Image src={review.avatar} alt={review.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-xs text-brand-yellow font-bold uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
