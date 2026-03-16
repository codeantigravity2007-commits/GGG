'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LogIn, UserPlus, Github, Mail, Lock, User as UserIcon } from 'lucide-react'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-6 py-12">
      <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md glassmorphism rounded-[40px] p-10 overflow-hidden"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter text-white mb-2">
            {isLogin ? 'WELCOME BACK' : 'JOIN THE FLOW'}
          </h2>
          <p className="text-white/40">
            {isLogin ? 'Login to access your premium collection' : 'Create an account to start your journey'}
          </p>
        </div>

        <div className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-brand-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-yellow/50 transition-colors"
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-brand-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-yellow/50 transition-colors"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-brand-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-yellow/50 transition-colors"
            />
          </div>

          <button className="w-full py-4 bg-brand-yellow text-brand-black font-black rounded-2xl hover:scale-[1.02] transition-transform mt-4 flex items-center justify-center gap-2">
            {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-[1px] flex-grow bg-white/10" />
          <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Or continue with</span>
          <div className="h-[1px] flex-grow bg-white/10" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-2 text-white/60 hover:bg-white/10 transition-colors">
            <Github size={18} /> Github
          </button>
          <button className="py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-2 text-white/60 hover:bg-white/10 transition-colors">
            <Mail size={18} /> Google
          </button>
        </div>

        <p className="mt-10 text-center text-sm text-white/40">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-brand-yellow font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </motion.div>
    </div>
  )
}

export default AuthPage
