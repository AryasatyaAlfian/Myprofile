import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import ProfileCard, { Profile } from './components/ProfileCard'
import { ethers } from 'ethers'

type OwnerInfo = {
  address: string
  signature?: string
  claimedAt?: string
}

const DEFAULT_PROFILE: Profile = {
  name: 'Your Name',
  bio: 'A short bio about you. Replace this with your own text.',
  avatar: '',
  socials: {
    twitter: '',
    website: ''
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE)
  const [connected, setConnected] = useState<string | null>(null)
  const [owner, setOwner] = useState<OwnerInfo | null>(null)
  const [readOnly, setReadOnly] = useState(false)

  useEffect(() => {
    try {
      // If URL contains public=..., load profile from URL (read-only share link)
      const params = new URLSearchParams(window.location.search)
      const pub = params.get('public')
      if (pub) {
        try {
          const parsed = JSON.parse(decodeURIComponent(pub))
          setProfile(parsed)
          setReadOnly(true)
        } catch (e) {
          // fallback to local
        }
      }

      const raw = localStorage.getItem('myprofile.profile')
      if (raw && !pub) setProfile(JSON.parse(raw))
    } catch (e) {
      // ignore
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('myprofile.profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    const raw = localStorage.getItem('myprofile.owner')
    if (raw) setOwner(JSON.parse(raw))
  }, [])

  // utility: claim ownership (sign message)
  async function claimOwnership() {
    try {
      const w = (window as any).ethereum
      if (!w) {
        alert('No Ethereum wallet found for claiming ownership.')
        return
      }
      const provider = new ethers.BrowserProvider(w)
      const signer = await provider.getSigner()
      const addr = await signer.getAddress()
      const message = `Claim ownership of profile for ${addr} at ${new Date().toISOString()}`
      const sig = await signer.signMessage(message)
      const info: OwnerInfo = { address: addr, signature: sig, claimedAt: new Date().toISOString() }
      localStorage.setItem('myprofile.owner', JSON.stringify(info))
      setOwner(info)
      alert('Ownership claimed for ' + addr)
    } catch (e) {
      console.error(e)
      alert('Failed to claim ownership')
    }
  }

  function generateShareLink() {
    // encode profile in URL (read-only snapshot)
    const payload = encodeURIComponent(JSON.stringify(profile))
    const url = `${window.location.origin}${window.location.pathname}?public=${payload}`
    navigator.clipboard?.writeText(url)
    alert('Share link copied to clipboard')
  }

  return (
    <div className="min-h-screen animated-bg text-slate-100">
      <Header onAddress={(addr) => setConnected(addr)} />

      <main className="max-w-4xl mx-auto p-6">
        <div className="mt-8">
          <ProfileCard profile={profile} setProfile={setProfile} isOwner={!!(connected && owner?.address?.toLowerCase() === connected?.toLowerCase())} readOnly={readOnly} />
        </div>

        <div className="mt-6 flex gap-3">
          {!owner && connected && !readOnly ? (
            <button onClick={claimOwnership} className="px-3 py-2 bg-green-600 rounded">Claim ownership (you)</button>
          ) : null}

          {!readOnly ? (
            <button onClick={generateShareLink} className="px-3 py-2 bg-indigo-600 rounded">Generate share link (read-only)</button>
          ) : null}
        </div>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700"> 
            <h3 className="font-semibold">About</h3>
            <p className="mt-2 text-slate-300">This is a place where you can introduce yourself more, list skills, and highlight projects. Edit your profile to update this content.</p>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700"> 
            <h3 className="font-semibold">Projects</h3>
            <p className="mt-2 text-slate-300">Add links to your work or GitHub repository. I can wire up a dynamic projects list if you want.</p>
          </div>
        </section>
      </main>
    </div>
  )
}
