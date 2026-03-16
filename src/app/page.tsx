'use client'

import React from 'react'
import { ArrowRight, Zap, Shield, Star } from 'lucide-react'
import Link from 'next/link'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import { Variants, motion } from 'framer-motion'
import MagneticButton from '@/components/MagneticButton'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } as any
  }
}

const HomePage = () => {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col"
    >
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[120px] animate-pulse" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div variants={itemVariants}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/5 text-brand-yellow text-xs font-bold tracking-widest uppercase mb-6">
              Exclusive Collection 2026
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
              GET GROOM <br />
              <span className="text-brand-yellow italic">GLOW ALWAYS</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              Step into the future of footwear. GGG brings you the most exclusive, 
              premium sneaker collection designed for those who never compromise on style.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton>
                <Link
                  href="/shop"
                  className="w-full sm:w-auto px-8 py-4 bg-brand-yellow text-brand-black font-bold rounded-full flex items-center justify-center gap-2"
                >
                  Explore Collection <ArrowRight size={20} />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/about"
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                >
                  Our Story
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-brand-yellow rounded-full" />
        </motion.div>
      </section>

      {/* Featured Brands / Info */}
      <section className="py-24 px-6 bg-brand-gray/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-8 glassmorphism rounded-3xl group hover:border-brand-yellow/30 transition-all">
              <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Fastest Drops</h3>
              <p className="text-white/50 leading-relaxed">
                Be the first to own the hottest releases with our lightning-fast checkout system.
              </p>
            </div>
            <div className="p-8 glassmorphism rounded-3xl group hover:border-brand-yellow/30 transition-all">
              <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Authentic Guaranteed</h3>
              <p className="text-white/50 leading-relaxed">
                Every pair undergoes a rigorous multi-step verification by our sneaker experts.
              </p>
            </div>
            <div className="p-8 glassmorphism rounded-3xl group hover:border-brand-yellow/30 transition-all">
              <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Star size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Premium Service</h3>
              <p className="text-white/50 leading-relaxed">
                Priority shipping and dedicated 24/7 support for all our glow members.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Reviews Section */}
      <Reviews />
      
      {/* Newsletter / CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto glassmorphism rounded-[40px] p-12 text-center md:flex items-center justify-between gap-12 text-left">
          <div className="mb-8 md:mb-0">
            <h2 className="text-4xl font-black italic tracking-tighter mb-4 text-white">JOIN THE <span className="text-brand-yellow">GLOW CLUB</span></h2>
            <p className="text-white/40">Get notified about exclusive drops, early access, and secret releases.</p>
          </div>
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Enter email"
              className="bg-brand-black/50 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-yellow/50 transition-colors w-64"
            />
            <button className="px-8 py-4 bg-brand-yellow text-brand-black font-black rounded-2xl hover:scale-[1.05] transition-transform">
              JOIN
            </button>
          </div>
        </div>
      </section>
    </motion.div>

  )
}

export default HomePage
