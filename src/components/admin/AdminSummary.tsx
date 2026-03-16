'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, Truck, Users, Package, 
  ArrowUpRight, ArrowDownRight, MoreVertical,
  Activity, ShoppingBag, TrendingUp, AlertCircle
} from 'lucide-react'

const AdminSummary = () => {
  const stats = [
    { label: 'Total Revenue', value: '$84,230', change: '+12.5%', isUp: true, icon: DollarSign },
    { label: 'Active Orders', value: '48', change: '+8.2%', isUp: true, icon: Truck },
    { label: 'Total Users', value: '1,240', change: '-2.4%', isUp: false, icon: Users },
    { label: 'Inventory Items', value: '3,420', change: '+14.1%', isUp: true, icon: Package },
  ]

  const orders = [
    { id: '#GG-9921', user: 'Liam Wright', product: 'Chiselled Mid', amount: '$150', status: 'Pending', time: '14:20 PM' },
    { id: '#GG-9920', user: 'Emma Stone', product: 'Air Force 1 Ultra', amount: '$120', status: 'Shipped', time: '13:45 PM' },
    { id: '#GG-9919', user: 'James Bond', product: 'Yeezy Boost 350', amount: '$220', status: 'Delivered', time: '12:10 PM' },
    { id: '#GG-9918', user: 'Sarah Connor', product: 'Retro High OG', amount: '$190', status: 'Processing', time: '11:30 AM' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-black italic tracking-tighter">SUMMARY</h1>
          <div className="flex items-center gap-2">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
             <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">System Live</span>
          </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 glassmorphism rounded-[32px] group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow/10 transition-colors">
                <stat.icon size={22} />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-full ${
                stat.isUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">{stat.label}</p>
            <h4 className="text-3xl font-black text-white italic">{stat.value}</h4>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 glassmorphism rounded-[32px] overflow-hidden">
          <div className="p-8 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-xl font-bold">Recent Orders</h3>
            <button className="text-xs font-bold text-brand-yellow hover:underline uppercase tracking-widest">
              View All
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] uppercase tracking-widest text-white/30 font-bold">
                  <th className="px-8 py-6">Order ID</th>
                  <th className="px-8 py-6">Customer</th>
                  <th className="px-8 py-6">Product</th>
                  <th className="px-8 py-6">Amount</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6 font-bold text-brand-yellow">{order.id}</td>
                    <td className="px-8 py-6 text-white">{order.user}</td>
                    <td className="px-8 py-6 text-white/60">{order.product}</td>
                    <td className="px-8 py-6 font-black text-white italic">{order.amount}</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' : 
                        order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500' :
                        order.status === 'Pending' ? 'bg-brand-yellow/10 text-brand-yellow' : 'bg-white/10 text-white/40'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2 text-white/20 hover:text-white transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glassmorphism rounded-[32px] p-8">
           <h3 className="text-xl font-bold mb-8">Quick Actions</h3>
           <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-brand-yellow/30 transition-all text-center group">
                 <Package className="text-brand-yellow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Add Product</span>
              </button>
              <button className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-brand-yellow/30 transition-all text-center group">
                 <Users className="text-brand-yellow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Customers</span>
              </button>
              <button className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-brand-yellow/30 transition-all text-center group">
                 <DollarSign className="text-brand-yellow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Sales Report</span>
              </button>
              <button className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-brand-yellow/30 transition-all text-center group">
                 <Truck className="text-brand-yellow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Ship Orders</span>
              </button>
           </div>

           <h3 className="text-xl font-bold mt-12 mb-8">Performance</h3>
           <div className="space-y-6">
              {[
                { label: 'Store Conversion', value: '4.2%', icon: TrendingUp, color: 'text-green-500' },
                { label: 'Avg. Order Value', value: '$185', icon: ShoppingBag, color: 'text-brand-yellow' },
                { label: 'Return Rate', value: '0.8%', icon: AlertCircle, color: 'text-red-500' },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <item.icon size={18} className={item.color} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{item.label}</span>
                   </div>
                   <span className="text-sm font-black text-white">{item.value}</span>
                </div>
              ))}
           </div>

           <h3 className="text-xl font-bold mt-12 mb-8">System Activity</h3>
           <div className="space-y-4">
              {[
                { user: 'Sarah J.', action: 'placed a new order', time: '2m ago' },
                { user: 'Admin', action: 'updated inventory for Chiselled Mid', time: '15m ago' },
                { user: 'Marcus K.', action: 'registered as a new member', time: '1h ago' },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest border-l-2 border-brand-yellow/20 pl-4 py-1">
                   <div className="flex-grow">
                      <span className="text-white">{activity.user}</span>
                      <span className="text-white/30 ml-2">{activity.action}</span>
                   </div>
                   <span className="text-white/20">{activity.time}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSummary
