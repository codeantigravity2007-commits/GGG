'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Heart, User, Settings, LogOut, Package, Clock } from 'lucide-react'
import Image from 'next/image'

const UserDashboard = () => {
  const stats = [
    { label: 'Total Orders', value: '12', icon: Package },
    { label: 'Wishlist Items', value: '24', icon: Heart },
    { label: 'Points earned', value: '1,250', icon: ShoppingBag },
  ]

  const recentOrders = [
    { id: '#GG-1204', name: 'Air Force 1 Ultra', date: 'Oct 24, 2026', status: 'Delivered', amount: '$120' },
    { id: '#GG-1205', name: 'Yeezy Boost 350', date: 'Nov 02, 2026', status: 'Processing', amount: '$220' },
  ]

  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-8 mb-16 p-8 glassmorphism rounded-[40px]">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-brand-yellow/20">
          <Image 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80" 
            alt="User Avatar"
            fill
            className="object-cover"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-black italic tracking-tighter text-white mb-2">ALEX RIVERA</h2>
          <p className="text-white/40 mb-4 font-medium">alex.rivera@example.com</p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button className="px-6 py-2 bg-brand-yellow text-brand-black text-sm font-bold rounded-full hover:scale-105 transition-transform">
              Edit Profile
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 text-sm font-bold rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 glassmorphism rounded-3xl"
              >
                <stat.icon className="text-brand-yellow mb-4" size={24} />
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">{stat.label}</p>
                <h4 className="text-3xl font-black text-white">{stat.value}</h4>
              </motion.div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="glassmorphism rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Clock size={20} className="text-brand-yellow" /> Recent Orders
              </h3>
              <button className="text-xs font-bold text-brand-yellow hover:underline uppercase tracking-widest">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div 
                  key={order.id} 
                  className="flex items-center justify-between p-6 bg-brand-black/40 rounded-2xl border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div>
                    <p className="text-xs text-brand-yellow font-bold mb-1">{order.id} • {order.date}</p>
                    <h5 className="font-bold text-white">{order.name}</h5>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-white italic mb-1">{order.amount}</p>
                    <span className={`text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full ${
                      order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' : 'bg-brand-yellow/10 text-brand-yellow'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="glassmorphism rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6">Account Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Saved Addresses', icon: Package },
                { label: 'Payment Methods', icon: ShoppingBag },
                { label: 'Notification Settings', icon: Settings },
                { label: 'Contact Support', icon: User },
              ].map((item) => (
                <button
                  key={item.label}
                  className="w-full text-left p-4 rounded-xl text-white/50 hover:text-brand-yellow hover:bg-white/5 transition-all flex items-center gap-4"
                >
                  <item.icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
