import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import { motion } from 'framer-motion'

export default function ConnectWallet({ onAddress }:{ onAddress?: (addr: string|null) => void }) {
  const [address, setAddress] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const a = (window as any).ethereum?.selectedAddress
    if (a) setAddress(a)
    onAddress?.(a ?? null)
  }, [])

  async function connect() {
    try {
      const w = (window as any).ethereum
      if (!w) {
        alert('No Ethereum wallet found. Install MetaMask or similar.')
        return
      }
      const provider = new ethers.BrowserProvider(w)
      const accounts = await provider.send('eth_requestAccounts', [])
      setAddress(accounts[0])
    } catch (err) {
      console.error(err)
    }
  }

  function copyAddress() {
    if (!address) return
    navigator.clipboard?.writeText(address).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div>
      {address ? (
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="px-3 py-2 bg-slate-700 rounded-md text-sm"
          >
            {address.slice(0, 6)}...{address.slice(-4)}
          </motion.div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={copyAddress}
            className="px-3 py-2 bg-slate-600 hover:bg-slate-500 rounded-md text-sm"
          >
            {copied ? 'Copied' : 'Copy'}
          </motion.button>
        </div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={connect}
          className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm shadow-md"
        >
          Connect Wallet
        </motion.button>
      )}
    </div>
  )
}
