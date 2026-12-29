import React, { useState } from 'react'
import { Calendar, Clock, MapPin, MessageSquare, CheckCircle, XCircle } from 'lucide-react'
import { AdoptionSchedule } from '../types'

interface AppointmentsViewProps {
  adoptions: AdoptionSchedule[]
  onOpenMap: (petId?: string) => void
  onOpenChat: (providerName: string) => void
  onUpdateStatus: (id: string, status: AdoptionSchedule['status']) => void
  darkMode?: boolean
}

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  adoptions,
  onOpenMap,
  onOpenChat,
  onUpdateStatus,
  darkMode = false
}) => {
  const [filterKind, setFilterKind] = useState<'all' | 'adoption' | 'service'>('all')

  const filtered = adoptions.filter((a) => filterKind === 'all' || a.kind === filterKind)

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-2xl font-extrabold font-brand tracking-tight">Appointments</h1>
        <p className="text-xs text-neutral-400 mt-0.5">Manage scheduled pet pickups and service bookings</p>
      </div>

      {/* Filter Pills */}
      <div className="px-5 py-2 flex space-x-2">
        {[
          { id: 'all', label: 'All' },
          { id: 'adoption', label: 'Adoptions' },
          { id: 'service', label: 'Services' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterKind(f.id as 'all' | 'adoption' | 'service')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterKind === f.id
                ? 'bg-[#FA8A34] text-white shadow-xs'
                : darkMode
                ? 'bg-[#25201E] text-neutral-300 border border-neutral-700'
                : 'bg-white text-neutral-600 border border-neutral-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-4">
        {filtered.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-[#FA8A34] mb-3">
              <Calendar size={28} />
            </div>
            <h3 className="font-extrabold text-sm text-neutral-800 dark:text-neutral-200">No scheduled appointments</h3>
            <p className="text-xs text-neutral-400 mt-1">Submit an adoption application or book a pet service.</p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 shadow-xs transition-all ${
                darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 rounded-2xl object-cover border border-neutral-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FA8A34] bg-orange-50 px-2 py-0.5 rounded-md">
                      {item.kind === 'adoption' ? 'Adoption Pickup' : 'Pet Service'}
                    </span>
                    <h3 className="font-extrabold text-sm mt-1 truncate">{item.title}</h3>
                    <p className="text-xs text-neutral-400 truncate">{item.subtitle}</p>
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-1 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                    item.status === 'Cancelled'
                      ? 'text-red-600 bg-red-50'
                      : item.status === 'Completed'
                      ? 'text-blue-600 bg-blue-50'
                      : item.status === 'Pending'
                      ? 'text-amber-600 bg-amber-50'
                      : 'text-green-600 bg-green-50'
                  }`}
                >
                  {item.status === 'Cancelled' ? <XCircle size={12} /> : <CheckCircle size={12} />}
                  <span>{item.status}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-300">
                  <Calendar size={14} className="text-[#FA8A34]" />
                  <span className="font-semibold">
                    {item.scheduledDate} {item.scheduledTime ? `• ${item.scheduledTime}` : ''}
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-300">
                  <Clock size={14} className="text-[#FA8A34]" />
                  <span>{item.message}</span>
                </div>

                <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-300">
                  <MapPin size={14} className="text-[#FA8A34]" />
                  <span className="truncate">{item.address}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  onClick={() => onOpenMap(item.petId)}
                  className="py-2.5 px-3 rounded-xl border border-[#FA8A34] text-[#FA8A34] text-xs font-bold hover:bg-orange-50 active:scale-95 transition-all text-center flex items-center justify-center space-x-1"
                >
                  <MapPin size={14} />
                  <span>View Map</span>
                </button>

                <button
                  onClick={() => onOpenChat(item.providerName)}
                  className="py-2.5 px-3 rounded-xl bg-[#FA8A34] hover:bg-[#E77520] text-white text-xs font-bold shadow-xs active:scale-95 transition-all text-center flex items-center justify-center space-x-1"
                >
                  <MessageSquare size={14} />
                  <span>Chat Provider</span>
                </button>
              </div>

              {item.status !== 'Completed' && item.status !== 'Cancelled' && (
                <div className="flex items-center justify-end space-x-3 mt-2.5 pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] font-bold">
                  <button
                    onClick={() => onUpdateStatus(item.id, 'Completed')}
                    className="text-green-600 hover:underline"
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => onUpdateStatus(item.id, 'Cancelled')}
                    className="text-red-500 hover:underline"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
