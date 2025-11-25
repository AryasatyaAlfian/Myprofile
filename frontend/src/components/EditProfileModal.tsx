import React, { Dispatch, SetStateAction, useState } from 'react'

import { Profile } from './ProfileCard'

export default function EditProfileModal({ open, onClose, profile, setProfile }: { open: boolean; onClose: () => void; profile: Profile; setProfile: Dispatch<SetStateAction<Profile>> }) {
  const [draft, setDraft] = useState<Profile>(profile)

  React.useEffect(() => setDraft(profile), [profile, open])

  function save() {
    setProfile(draft)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative bg-slate-800 rounded-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold">Edit Profile</h3>

        <div className="mt-4 flex flex-col gap-3">
          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="p-2 rounded bg-slate-700 border border-slate-600" placeholder="Name" />
          <input value={draft.avatar || ''} onChange={(e) => setDraft({ ...draft, avatar: e.target.value })} className="p-2 rounded bg-slate-700 border border-slate-600" placeholder="Avatar URL (/public/...)" />
          <textarea value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} className="p-2 rounded bg-slate-700 border border-slate-600" placeholder="Short bio" />
          <input value={draft.socials?.twitter || ''} onChange={(e) => setDraft({ ...draft, socials: { ...(draft.socials || {}), twitter: e.target.value } })} className="p-2 rounded bg-slate-700 border border-slate-600" placeholder="Twitter URL" />
          <input value={draft.socials?.website || ''} onChange={(e) => setDraft({ ...draft, socials: { ...(draft.socials || {}), website: e.target.value } })} className="p-2 rounded bg-slate-700 border border-slate-600" placeholder="Website URL" />
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 bg-slate-600 rounded">Cancel</button>
          <button onClick={save} className="px-3 py-2 bg-indigo-600 rounded">Save</button>
        </div>
      </div>
    </div>
  )
}
