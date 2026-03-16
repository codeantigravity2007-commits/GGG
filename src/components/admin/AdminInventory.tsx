'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Edit2, Trash2, MoreVertical, Filter } from 'lucide-react'
import Image from 'next/image'

const AdminInventory = () => {
  const [products] = useState([
    { id: '1', name: 'Air Force 1 Ultra', brand: 'Nike', price: 120, stock: 12, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80', status: 'In Stock' },
    { id: '2', name: 'Yeezy Boost 350', brand: 'Adidas', price: 220, stock: 5, image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=400&q=80', status: 'Low Stock' },
    { id: '3', name: '990v5 Classic', brand: 'New Balance', price: 185, stock: 8, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80', status: 'In Stock' },
    { id: '4', name: 'Chiselled Mid', brand: 'GGG', price: 150, stock: 20, image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&q=80', status: 'In Stock' },
  ])

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-black italic tracking-tighter">INVENTORY</h1>
        <div className="flex items-center gap-3 w-full md:w-auto">
           <div className="relative flex-grow md:w-64">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
             <input 
               type="text" 
               placeholder="Search inventory..." 
               className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-xs focus:outline-none focus:border-brand-yellow/50 transition-colors"
             />
           </div>
           <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/40 hover:text-white">
             <Filter size={18} />
           </button>
           <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-yellow text-brand-black font-bold rounded-xl hover:scale-105 transition-transform">
             <Plus size={18} /> ADD
           </button>
        </div>
      </div>

      <div className="glassmorphism rounded-[32px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10px] uppercase tracking-widest text-white/30 font-bold">
                <th className="px-8 py-6 text-center">Image</th>
                <th className="px-8 py-6">Product & Brand</th>
                <th className="px-8 py-6">Price</th>
                <th className="px-8 py-6">Stock</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {products.map((product) => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-4">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/5 mx-auto">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div>
                      <h5 className="font-bold text-white group-hover:text-brand-yellow transition-colors">{product.name}</h5>
                      <span className="text-[10px] uppercase font-black tracking-widest text-white/30">{product.brand}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 font-black italic text-white">${product.price}</td>
                  <td className="px-8 py-4 font-bold text-white/60">{product.stock} Units</td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      product.status === 'In Stock' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 text-white/20 hover:text-white transition-colors">
                         <Edit2 size={16} />
                       </button>
                       <button className="p-2 text-white/20 hover:text-red-500 transition-colors">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminInventory
