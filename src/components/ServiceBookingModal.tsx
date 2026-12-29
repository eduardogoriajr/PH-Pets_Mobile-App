import React, { useState } from 'react'
import { X, Calendar, Clock, MapPin } from 'lucide-react'
import { ServiceItem, UserProfile } from '../types'

interface ServiceBookingModalProps {
  service: ServiceItem | null
  user: UserProfile
  onClose: () => void
  onConfirmBooking: (payload: {
    service: ServiceItem
    scheduledDate: string
    scheduledTime: string
    petName: string
    address: string
    notes: string
  }) => void
  darkMode?: boolean
}

export const ServiceBookingModal: React.FC<ServiceBookingModalProps> = ({
  service,
  user,
  onClose,
  onConfirmBooking,
  darkMode = false
}) => {
  const [scheduledDate, setScheduledDate] = useState('March 22, 2025')
  const [scheduledTime, setScheduledTime] = useState('10:00 AM')
  const [petName, setPetName] = useState('Kot (Tabby Cat)')
  const [address, setAddress] = useState(user.address)
  const [notes, setNotes] = useState('Please call upon arrival at the gate.')

  if (!service) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onConfirmBooking({
      service,
      scheduledDate,
      scheduledTime,
      petName,
      address,
      notes
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs animate-in fade-in">
      <div
        className={`w-full max-w-md max-h-[88vh] rounded-t-3xl flex flex-col overflow-hidden shadow-2xl ${
          darkMode ? 'bg-[#201C1A] text-white' : 'bg-white text-[#222222]'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <h3 className="font-extrabold text-base">Book Pet Service</h3>
            <p className="text-[11px] text-[#FA8A34] font-semibold">{service.name}</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-neutral-400 hover:text-neutral-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <div className={`p-3 rounded-2xl border flex items-center justify-between ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-orange-50/70 border-orange-100'
          }`}>
            <div className="flex items-center space-x-3">
              <img src={service.image} alt={service.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h4 className="font-extrabold text-xs">{service.serviceType}</h4>
                <p className="text-[11px] text-neutral-500">{service.category}</p>
              </div>
            </div>
            <span className="font-extrabold text-sm text-[#FA8A34]">
              ₱{service.price.toLocaleString('en-US')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-neutral-500 flex items-center space-x-1 mb-1">
                <Calendar size={12} className="text-[#FA8A34]" />
                <span>Date</span>
              </label>
              <input
                type="text"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                required
                className={`w-full px-3 py-2.5 rounded-xl border font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
                }`}
              />
            </div>
            <div>
              <label className="font-bold text-neutral-500 flex items-center space-x-1 mb-1">
                <Clock size={12} className="text-[#FA8A34]" />
                <span>Time Slot</span>
              </label>
              <select
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl border font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
                }`}
              >
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="1:30 PM">1:30 PM</option>
                <option value="3:30 PM">3:30 PM</option>
                <option value="5:00 PM">5:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-neutral-500 block mb-1">Pet Name &amp; Breed</label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              required
              className={`w-full px-3.5 py-2.5 rounded-xl border font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
              }`}
            />
          </div>

          <div>
            <label className="font-bold text-neutral-500 flex items-center space-x-1 mb-1">
              <MapPin size={12} className="text-[#FA8A34]" />
              <span>Service Address</span>
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className={`w-full px-3.5 py-2.5 rounded-xl border font-semibold focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
              }`}
            />
          </div>

          <div>
            <label className="font-bold text-neutral-500 block mb-1">Special Instructions</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border font-medium focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
              }`}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
          >
            Confirm Booking (₱{service.price.toLocaleString('en-US')})
          </button>
        </form>
      </div>
    </div>
  )
}
