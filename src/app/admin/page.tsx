'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, 
  Package, 
  Users, 
  LayoutDashboard, 
  Search, 
  Bell,
  Settings,
  Plus
} from 'lucide-react'
import AdminSummary from '../../components/admin/AdminSummary'
import AdminInventory from '../../components/admin/AdminInventory'
import AdminAnalytics from '../../components/admin/AdminAnalytics'
import AdminCustomers from '../../components/admin/AdminCustomers'

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'customers', label: 'Customers', icon: Users },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminSummary />
      case 'inventory': return <AdminInventory />
      case 'analytics': return <AdminAnalytics />
      case 'customers': return <AdminCustomers />
      default: return <AdminSummary />
    }
  }

  return (
    <div className="min-h-screen bg-brand-black flex">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-white/10 flex flex-col items-center lg:items-start py-8 transition-all">
        <div className="px-6 mb-12">
            <h2 className="text-2xl font-black italic tracking-tighter text-brand-yellow hidden lg:block">GGG ADMIN</h2>
            <div className="w-10 h-10 bg-brand-yellow rounded-xl flex items-center justify-center lg:hidden">
                <span className="text-brand-black font-black italic">G</span>
            </div>
        </div>

        <nav className="flex-grow w-full px-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand-yellow text-brand-black font-bold shadow-lg shadow-brand-yellow/20' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon size={20} />
              <span className="hidden lg:block text-sm">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 w-full mt-auto space-y-2">
           <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-white/40 hover:text-white hover:bg-white/5 transition-all">
             <Settings size={20} />
             <span className="hidden lg:block text-sm">Settings</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Top Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-brand-black/50 backdrop-blur-md sticky top-0 z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              placeholder="Search data, orders, customers..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-xs focus:outline-none focus:border-brand-yellow/50 transition-colors"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-white/40 hover:text-white bg-white/5 rounded-xl transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-yellow rounded-full border-2 border-brand-black" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
               <div className="text-right hidden sm:block">
                 <p className="text-xs font-bold text-white leading-none mb-1">Admin User</p>
                 <p className="text-[10px] text-brand-yellow font-bold uppercase tracking-widest">Super Admin</p>
               </div>
               <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow font-bold">
                 AD
               </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

export default AdminPanel
