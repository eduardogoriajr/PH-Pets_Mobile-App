import React, { useState } from 'react'
import { ArrowLeft, Calendar, ChevronRight } from 'lucide-react'
import { PetListing, UserProfile } from '../types'

interface AdoptApplicationViewProps {
  pet: PetListing
  user: UserProfile
  onBack: () => void
  onSubmitApplication: (data: {
    petId: string
    petName: string
    adopterName: string
    adopterPhone: string
    scheduledDate: string
    message: string
  }) => void
  darkMode?: boolean
}

export const AdoptApplicationView: React.FC<AdoptApplicationViewProps> = ({
  pet,
  user,
  onBack,
  onSubmitApplication,
  darkMode = false
}) => {
  const [scheduledDate, setScheduledDate] = useState('March 19, 2025')
  const [adopterName, setAdopterName] = useState(user.name)
  const [adopterPhone, setAdopterPhone] = useState(user.phone)
  const [message, setMessage] = useState('I would like to pick up Kot at 5:00PM')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmitApplication({
      petId: pet.id,
      petName: pet.name,
      adopterName,
      adopterPhone,
      scheduledDate,
      message
    })
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        {/* Top App Bar */}
        <div className="px-4 py-3 flex items-center justify-between sticky top-0 bg-inherit z-20 border-b border-neutral-100">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-colors"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
          </button>
          <h2 className="font-extrabold text-base tracking-tight">Adopt Pet</h2>
          <div className="w-8" />
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Pet Information Card */}
          <div>
            <h3 className="text-sm font-extrabold mb-3">Pet Information</h3>
            <div className={`p-3 rounded-2xl border flex items-center justify-between ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="flex items-center space-x-3">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                />
                <div>
                  <h4 className="font-extrabold text-sm">{pet.name}</h4>
                  <p className="text-xs text-neutral-400">{pet.breed}</p>
                </div>
              </div>
              <span className="text-sm font-extrabold text-[#FA8A34]">
                {pet.price === 0 ? 'Free' : `₱${pet.price}`}
              </span>
            </div>
          </div>

          {/* Create Schedule Card */}
          <div>
            <h3 className="text-sm font-extrabold mb-3">Create Schedule</h3>
            <div className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer hover:border-[#FA8A34] transition-all ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
            }`}>
              <div className="flex items-center space-x-3">
                <Calendar size={18} className="text-[#FA8A34]" />
                <input
                  type="text"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="text-xs font-bold bg-transparent focus:outline-none"
                />
              </div>
              <ChevronRight size={18} className="text-neutral-400" />
            </div>
          </div>

          {/* Adopter Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold">Adopter Information</h3>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Input your name"
                value={adopterName}
                onChange={(e) => setAdopterName(e.target.value)}
                required
                className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200 text-neutral-800'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1">
                Phone
              </label>
              <input
                type="text"
                placeholder="Input your #"
                value={adopterPhone}
                onChange={(e) => setAdopterPhone(e.target.value)}
                required
                className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200 text-neutral-800'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1">
                Additional Message
              </label>
              <textarea
                rows={3}
                placeholder="I would like to pick up Kot at 5:00PM"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200 text-neutral-800'
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
          >
            Send Application
          </button>
        </form>
      </div>
    </div>
  )
}
