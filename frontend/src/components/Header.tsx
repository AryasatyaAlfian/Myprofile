import React from 'react'
import ConnectWallet from './ConnectWallet'
import { motion } from 'framer-motion'

export default function Header({ onAddress }:{ onAddress?: (addr: string|null) => void }) {
  return (
    <header className="py-6 border-b border-slate-700">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div animate={{ rotate: [0, 6, -6, 0] }} transition={{ duration: 6, repeat: Infinity }} className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white">
            MP
          </motion.div>
          <h1 className="text-xl font-semibold">My Web3 Profile</h1>
        </div>
        <div>
          <ConnectWallet onAddress={onAddress} />
        </div>
      </div>
    </header>
  )
}
