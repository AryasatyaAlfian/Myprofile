import React, { Dispatch, SetStateAction, useState } from 'react'
import EditProfileModal from './EditProfileModal'
import { motion } from 'framer-motion'

export type Profile = {
  name: string
  bio: string
  avatar?: string
  socials?: {
    twitter?: string
    website?: string
  }
}

export default function ProfileCard({ profile, setProfile, isOwner, readOnly }: { profile: Profile; setProfile: Dispatch<SetStateAction<Profile>>; isOwner?: boolean; readOnly?: boolean }) {
  const [editing, setEditing] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-slate-800/60 to-slate-800/40 backdrop-blur rounded-2xl p-6 shadow-lg border border-slate-700"
    >
      <div className="md:flex md:items-center md:gap-6 lg:gap-8">
        <div className="flex-shrink-0">
          <div className="relative">
            <div className="p-1 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500">
              <div className="w-28 h-28 rounded-xl bg-slate-800 overflow-hidden flex items-center justify-center">
                {profile.avatar ? (
                  <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-3xl font-bold text-white">{profile.name?.slice(0, 1) ?? 'U'}</div>
                )}
              </div>
            </div>
            <span className="absolute -bottom-3 left-0 bg-slate-900/60 px-2 py-1 rounded text-xs text-slate-300">Profile</span>
          </div>
        </div>

        <div className="mt-4 md:mt-0 md:flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{profile.name}</h2>
              <p className="mt-2 text-slate-300 max-w-xl">{profile.bio}</p>
            </div>

            {(!readOnly && isOwner) ? (
              <div className="ml-4">
                <motion.button whileTap={{ scale: 0.96 }} onClick={() => setEditing(true)} className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md">Edit</motion.button>
              </div>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {/* Example tags / sections - customize in Edit modal */}
            <span className="text-xs bg-slate-700 px-2 py-1 rounded">Solidity</span>
            <span className="text-xs bg-slate-700 px-2 py-1 rounded">Frontend</span>
            <span className="text-xs bg-slate-700 px-2 py-1 rounded">NFTs</span>
          </div>

          <div className="mt-4 flex gap-4">
            {profile.socials?.twitter ? (
              <a href={profile.socials.twitter} target="_blank" rel="noreferrer" className="text-sm text-indigo-400 hover:underline">Twitter</a>
            ) : null}
            {profile.socials?.website ? (
              <a href={profile.socials.website} target="_blank" rel="noreferrer" className="text-sm text-indigo-400 hover:underline">Website</a>
            ) : null}
          </div>
        </div>
      </div>

      <EditProfileModal open={editing} onClose={() => setEditing(false)} profile={profile} setProfile={setProfile} />
    </motion.section>
  )
}
