import React, { useState, useRef } from 'react'
import { ArrowLeft, Camera } from 'lucide-react'
import { UserProfile } from '../types'

interface EditProfileViewProps {
  user: UserProfile
  onBack: () => void
  onSave: (updated: Partial<UserProfile>) => void
  darkMode?: boolean
}

export const EditProfileView: React.FC<EditProfileViewProps> = ({
  user,
  onBack,
  onSave,
  darkMode = false
}) => {
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [phone, setPhone] = useState(user.phone)
  const [address, setAddress] = useState(user.address)
  const [avatar, setAvatar] = useState(user.avatar)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ name, email, phone, address, avatar })
    onBack()
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-inherit z-20">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
          </button>
          <h2 className="font-extrabold text-base tracking-tight">Edit Profile</h2>
          <div className="w-8" />
        </div>

        {/* Real File Upload Avatar Section */}
        <div className="flex flex-col items-center pt-6 pb-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
          <div className="relative">
            <img
              src={avatar}
              alt={name}
              className="w-24 h-24 rounded-full object-cover border-4 border-[#FA8A34] shadow-md"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 p-2 bg-[#FA8A34] text-white rounded-full shadow-xs hover:bg-[#E77520] active:scale-90 transition-transform"
            >
              <Camera size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-bold text-[#FA8A34] mt-2.5 hover:underline"
          >
            Change Photo
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`w-full px-4 py-3 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-800'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`w-full px-4 py-3 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-800'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className={`w-full px-4 py-3 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-800'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">Address</label>
            <textarea
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className={`w-full px-4 py-3 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-800'
              }`}
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
