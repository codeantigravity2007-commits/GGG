'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Search, SlidersHorizontal } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { Product } from '@/types'

// Mock Data for Initial Shop View
const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Air Force 1 Ultra', brand: 'Nike', price: 120, inventory: 12, image_url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80', description: '', created_at: '' },
  { id: '2', name: 'Yeezy Boost 350', brand: 'Adidas', price: 220, inventory: 5, image_url: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80', description: '', created_at: '' },
  { id: '3', name: '990v5 Classic', brand: 'New Balance', price: 185, inventory: 8, image_url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80', description: '', created_at: '' },
  { id: '4', name: 'Chiselled Mid', brand: 'GGG', price: 150, inventory: 20, image_url: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80', description: '', created_at: '' },
  { id: '5', name: 'Retro High OG', brand: 'Jordan', price: 190, inventory: 3, image_url: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80', description: '', created_at: '' },
  { id: '6', name: 'Chuck 70 Hi', brand: 'Converse', price: 85, inventory: 15, image_url: 'https://images.unsplash.com/photo-1597044768535-0949023a8f45?w=800&q=80', description: '', created_at: '' },
]

const ShopPage = () => {
  const [selectedBrand, setSelectedBrand] = useState('All')
  const brands = ['All', 'Nike', 'Adidas', 'Jordan', 'New Balance', 'GGG']

  const filteredProducts = selectedBrand === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.brand === selectedBrand)

  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-4">
            SHOP THE <span className="text-brand-yellow">FLOW</span>
          </h2>
          <p className="text-white/50 max-w-md">
            Browse our curated collection of premium sneakers from worldwide brands and GGG originals.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              placeholder="Search sneakers..."
              className="w-full bg-brand-gray border border-white/10 rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-yellow/50 transition-colors"
            />
          </div>
          <button className="p-3 bg-brand-gray border border-white/10 rounded-full text-white/60 hover:text-brand-yellow">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Categories / Filter */}
      <div className="flex items-center gap-3 overflow-x-auto pb-8 mb-4 no-scrollbar">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            className={`px-8 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              selectedBrand === brand 
                ? 'bg-brand-yellow text-brand-black shadow-lg shadow-brand-yellow/20 translate-y-[-2px]' 
                : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </div>
  )
}

export default ShopPage
