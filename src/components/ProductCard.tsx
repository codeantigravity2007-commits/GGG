'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, Heart } from 'lucide-react'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      className="group relative flex flex-col glassmorphism rounded-3xl overflow-hidden p-4 hover:border-brand-yellow/50 transition-all duration-500"
    >
      {/* Wishlist Button */}
      <button className="absolute top-6 right-6 z-10 p-2 bg-brand-black/50 backdrop-blur-md rounded-full border border-white/10 text-white/60 hover:text-brand-yellow hover:scale-110 active:scale-95 transition-all">
        <Heart size={18} />
      </button>

      {/* Image Wrapper */}
      <div className="relative aspect-square rounded-2xl bg-brand-gray overflow-hidden mb-6">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
           <div className="px-6 py-2 bg-brand-yellow text-brand-black font-bold rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             View Details
           </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow px-2">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-yellow uppercase mb-1 block">
              {product.brand}
            </span>
            <h3 className="text-xl font-bold text-white group-hover:text-brand-yellow transition-colors truncate max-w-[180px]">
              {product.name}
            </h3>
          </div>
          <span className="text-xl font-black text-white italic">
            ${product.price}
          </span>
        </div>
        
        <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/5">
           <span className="text-xs text-white/40 font-medium">
             {product.inventory > 0 ? `${product.inventory} in stock` : 'Out of Stock'}
           </span>
           <button className="w-10 h-10 bg-white/5 hover:bg-brand-yellow hover:text-brand-black rounded-xl flex items-center justify-center transition-all">
             <Plus size={20} />
           </button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
