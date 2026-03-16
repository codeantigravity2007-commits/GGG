'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Calendar, Award, MoreVertical } from 'lucide-react'
import Image from 'next/image'

const AdminCustomers = () => {
  const customers = [
    { id: '1', name: 'Liam Wright', email: 'liam@example.com', spent: '$1,250', orders: 12, joined: 'Oct 24, 2025', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&q=80' },
    { id: '2', name: 'Emma Stone', email: 'emma@example.com', spent: '$4,200', orders: 28, joined: 'Sep 12, 2025', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
    { id: '3', name: 'Noah Miller', email: 'noah@example.com', spent: '$850', orders: 5, joined: 'Nov 02, 2025', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
    { id: '4', name: 'Ava Brown', email: 'ava@example.com', spent: '$2,100', orders: 15, joined: 'Aug 15, 2025', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-black italic tracking-tighter">CUSTOMERS</h1>
          <button className="px-6 py-2.5 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors text-xs uppercase tracking-widest">
            Export List
          </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {customers.map((customer, i) => (
           <motion.div
             key={customer.id}
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: i * 0.1 }}
             className="glassmorphism rounded-[32px] p-8 text-center relative group"
           >
              <button className="absolute top-6 right-6 p-2 text-white/20 hover:text-white transition-colors">
                <MoreVertical size={16} />
              </button>
             
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-6 border-2 border-brand-yellow/20 group-hover:border-brand-yellow transition-all">
                <Image src={customer.avatar} alt={customer.name} fill className="object-cover" />
              </div>

              <h4 className="text-lg font-bold text-white mb-1">{customer.name}</h4>
              <p className="text-[10px] text-white/40 font-medium mb-6">{customer.email}</p>

              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
                 <div>
                    <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">Spent</p>
                    <p className="text-sm font-black text-brand-yellow italic">{customer.spent}</p>
                 </div>
                 <div>
                    <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-1">Orders</p>
                    <p className="text-sm font-black text-white italic">{customer.orders}</p>
                 </div>
              </div>
           </motion.div>
         ))}
      </div>

      <div className="glassmorphism rounded-[32px] p-8">
         <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">New Registrations</h3>
            <div className="flex gap-2">
               {[1, 2, 3, 4, 5].map((day) => (
                  <div key={day} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-bold text-white/40">
                     {day + 10}
                  </div>
               ))}
            </div>
         </div>
         
         <div className="space-y-4">
            {customers.slice(0, 3).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-4 bg-brand-black/40 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow">
                       <User size={18} />
                    </div>
                    <div>
                       <h5 className="font-bold text-white text-sm">{customer.name}</h5>
                       <p className="text-[10px] text-white/30">Joined {customer.joined}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <Award className="text-brand-yellow" size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">Pro Member</span>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  )
}

export default AdminCustomers
