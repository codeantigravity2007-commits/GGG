'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react'

const AdminAnalytics = () => {
  const chartData = [1200, 1900, 1500, 2500, 2200, 3000, 4500]
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  
  const maxVal = Math.max(...chartData)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-black italic tracking-tighter">ANALYTICS</h1>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
             <span className="text-xs font-bold text-white/60">Last 7 Months</span>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Chart */}
        <div className="glassmorphism rounded-[32px] p-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-[10px] uppercase font-bold text-brand-yellow tracking-widest mb-1">Growth</p>
              <h3 className="text-xl font-bold">Monthly Sales</h3>
            </div>
            <div className="text-right">
              <h4 className="text-2xl font-black text-white italic">$42,300</h4>
              <p className="text-[10px] text-green-500 font-bold">+24% vs last period</p>
            </div>
          </div>

          <div className="h-64 flex items-end justify-between gap-2 px-4">
             {chartData.map((val, i) => (
               <div key={i} className="flex-grow flex flex-col items-center gap-4 group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / maxVal) * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                    className="w-full max-w-[40px] bg-white/5 group-hover:bg-brand-yellow rounded-t-xl transition-colors relative"
                  >
                     {/* Tooltip-like value */}
                     <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity">
                        ${val}
                     </span>
                  </motion.div>
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{months[i]}</span>
               </div>
             ))}
          </div>
        </div>

        {/* User Distribution */}
        <div className="glassmorphism rounded-[32px] p-8">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold">User Acquisition</h3>
             <Users className="text-brand-yellow/20" size={40} />
          </div>

          <div className="space-y-6">
             {[
               { label: 'Organic Search', value: 45, color: '#FEF01E' },
               { label: 'Social Media', value: 30, color: '#ffffff' },
               { label: 'Direct Traffic', value: 15, color: '#333333' },
               { label: 'Referrals', value: 10, color: '#1a1a1a' },
             ].map((item, i) => (
               <div key={item.label} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                     <span className="text-white/60">{item.label}</span>
                     <span className="text-white">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                     />
                  </div>
               </div>
             ))}
          </div>
          
          <div className="mt-12 flex items-center justify-around border-t border-white/5 pt-8">
             <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">Total Users</p>
                <h5 className="text-xl font-black text-white italic">12.4K</h5>
             </div>
             <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">New Today</p>
                <h5 className="text-xl font-black text-brand-yellow italic">+245</h5>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminAnalytics
