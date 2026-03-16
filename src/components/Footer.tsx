'use client'

import React from 'react'
import Link from 'next/link'
import { Instagram, Twitter, Facebook, ArrowUpRight, Github } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const links = [
    { title: 'Shop', items: ['All Collections', 'Sneakers', 'Accessories', 'New Drops'] },
    { title: 'Support', items: ['Shipping Policy', 'Returns & Exchanges', 'Care Guide', 'FAQ'] },
    { title: 'Brand', items: ['Our Story', 'GGG Community', 'Careers', 'Contact'] },
  ]

  return (
    <footer className="bg-brand-gray/50 border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Logo & Info */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-black italic tracking-tighter text-brand-yellow">GGG</span>
              <span className="text-white font-bold ml-2">GET GROOM GLOW</span>
            </Link>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Elevating the sneaker game since 2024. GGG is more than just a store; it’s a culture of glowing through style, authenticity, and premium curation.
            </p>
            <div className="flex items-center gap-6">
              {[Instagram, Twitter, Github, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#FEF01E' }}
                  className="text-white/40 transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {links.map((group) => (group && group.items && (
            <div key={group.title}>
              <h4 className="text-sm font-black uppercase tracking-widest text-white mb-6 italic">{group.title}</h4>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item}>
                    <Link 
                      href="#" 
                      className="text-white/40 hover:text-white transition-colors text-sm flex items-center group"
                    >
                      {item}
                      <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">
            © {currentYear} GGG STORE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-8">
            {['Privacy Policy', 'Terms of Service', 'Cookies Settings'].map((text) => (
              <Link key={text} href="#" className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors">
                {text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
