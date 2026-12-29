import React, { useState } from 'react'
import { ArrowLeft, Search, Navigation, MapPin, Clock, MessageSquare, Plus, Minus, LocateFixed } from 'lucide-react'
import { PetListing } from '../types'

interface NearbyMapViewProps {
  pet: PetListing
  allPets: PetListing[]
  onBack: () => void
  onSelectPet: (pet: PetListing) => void
  onChatSeller: (pet: PetListing) => void
  onContinuePet: (pet: PetListing) => void
  darkMode?: boolean
}

export const NearbyMapView: React.FC<NearbyMapViewProps> = ({
  pet,
  allPets,
  onBack,
  onSelectPet,
  onChatSeller,
  onContinuePet,
  darkMode = false
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [zoom, setZoom] = useState(1)

  const userX = 72
  const userY = 26
  const activeX = pet.mapX ?? 62
  const activeY = pet.mapY ?? 56

  const matchingPets = allPets.filter(
    (p) =>
      searchTerm.trim() === '' ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sellerAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.breed.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden bg-[#ECEAE4]">
      {/* Top Search & Nav Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 safe-top bg-gradient-to-b from-white/95 via-white/70 to-transparent">
        <div className="flex items-center space-x-2">
          <button
            onClick={onBack}
            className="p-2.5 bg-white rounded-full shadow-md text-neutral-800 hover:bg-neutral-50 active:scale-95 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 bg-white rounded-full px-4 py-2.5 flex items-center space-x-2 shadow-md border border-neutral-100">
            <Search size={16} className="text-neutral-400" />
            <input
              type="text"
              placeholder="Search Nearby pets or Manila street..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs bg-transparent focus:outline-none text-neutral-800 font-semibold"
            />
          </div>
        </div>
      </div>

      {/* Right Map Zoom Controls */}
      <div className="absolute right-4 top-24 z-20 flex flex-col space-y-2">
        <button
          onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
          className="w-9 h-9 bg-white rounded-xl shadow-md flex items-center justify-center text-neutral-700 hover:bg-neutral-50 active:scale-95"
          title="Zoom In"
        >
          <Plus size={18} />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
          className="w-9 h-9 bg-white rounded-xl shadow-md flex items-center justify-center text-neutral-700 hover:bg-neutral-50 active:scale-95"
          title="Zoom Out"
        >
          <Minus size={18} />
        </button>
        <button
          onClick={() => setZoom(1)}
          className="w-9 h-9 bg-white rounded-xl shadow-md flex items-center justify-center text-[#FA8A34] hover:bg-neutral-50 active:scale-95"
          title="Recenter"
        >
          <LocateFixed size={18} />
        </button>
      </div>

      {/* Interactive SVG Street Map of Sampaloc / UST / Manila */}
      <div
        className="w-full h-full relative overflow-hidden transition-transform duration-300 origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {/* Base Urban Ground */}
          <rect width="100" height="100" fill={darkMode ? '#262321' : '#F2EFE9'} />

          {/* Green Parks & UST Campus */}
          <rect x="24" y="18" width="26" height="22" rx="2" fill={darkMode ? '#273A2B' : '#D4ECCD'} />
          <rect x="33" y="25" width="9" height="11" rx="1.5" fill={darkMode ? '#334E39' : '#B7DFB0'} />
          <rect x="64" y="64" width="16" height="14" rx="2" fill={darkMode ? '#273A2B' : '#D4ECCD'} />

          {/* Pasig River / Estero Curve */}
          <path
            d="M 0 88 Q 30 82 55 90 T 100 84 L 100 100 L 0 100 Z"
            fill={darkMode ? '#1F3A4D' : '#BCE0F7'}
          />

          {/* Secondary Grid Streets */}
          <g stroke={darkMode ? '#3B3633' : '#FFFFFF'} strokeWidth="1.1">
            <line x1="12" y1="0" x2="12" y2="100" />
            <line x1="25" y1="0" x2="25" y2="100" />
            <line x1="38" y1="0" x2="38" y2="100" />
            <line x1="54" y1="0" x2="54" y2="100" />
            <line x1="68" y1="0" x2="68" y2="100" />
            <line x1="84" y1="0" x2="84" y2="100" />
            <line x1="0" y1="16" x2="100" y2="16" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="45" x2="100" y2="45" />
            <line x1="0" y1="60" x2="100" y2="60" />
            <line x1="0" y1="74" x2="100" y2="74" />
          </g>

          {/* Major Thoroughfares: España Blvd, Lacson Ave, Dapitan St */}
          <path d="M 10 68 L 95 14" stroke={darkMode ? '#4F5D73' : '#9EB6D4'} strokeWidth="2.6" fill="none" />
          <path d="M 22 0 L 20 88" stroke={darkMode ? '#4F5D73' : '#9EB6D4'} strokeWidth="2.4" fill="none" />
          <path d="M 48 44 L 62 56 L 62 72" stroke={darkMode ? '#3B3633' : '#FFE39E'} strokeWidth="1.8" fill="none" />

          {/* District & Landmark Labels */}
          <text x="27" y="23" fontSize="2.8" fontWeight="700" fill={darkMode ? '#CBD5E1' : '#475569'}>
            UST Campus
          </text>
          <text x="58" y="34" fontSize="2.5" fontWeight="600" fill={darkMode ? '#94A3B8' : '#64748B'} transform="rotate(-32 58 34)">
            España Blvd
          </text>
          <text x="6" y="79" fontSize="5" fontWeight="800" fill={darkMode ? '#E2E8F0' : '#1E293B'}>
            Manila
          </text>
          <rect x="40" y="42" width="7" height="3.2" rx="0.8" fill="#16A34A" />
          <text x="43.5" y="44.5" textAnchor="middle" fontSize="2.1" fontWeight="700" fill="#FFF">
            170
          </text>

          {/* Active Dashed Route Line from User GPS to Selected Pet */}
          <path
            d={`M ${userX} ${userY} L ${(userX + activeX) / 2 - 6} ${(userY + activeY) / 2 + 2} L ${activeX} ${activeY}`}
            stroke="#2563EB"
            strokeWidth="1.4"
            strokeDasharray="2.5,2"
            fill="none"
            strokeLinecap="round"
          />

          {/* User Live Location Marker */}
          <circle cx={userX} cy={userY} r="4.5" fill="#3B82F6" opacity="0.22" />
          <circle cx={userX} cy={userY} r="2.2" fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>

        {/* Interactive Pet Pins */}
        {matchingPets.map((item) => {
          const isSelected = item.id === pet.id
          const px = item.mapX ?? 50
          const py = item.mapY ?? 50
          return (
            <button
              key={item.id}
              onClick={() => onSelectPet(item)}
              style={{ left: `${px}%`, top: `${py}%` }}
              className={`absolute -translate-x-1/2 -translate-y-full transition-all ${
                isSelected ? 'z-20 scale-115' : 'z-10 hover:scale-110 opacity-90'
              }`}
              title={`${item.name} (${item.sellerAddress})`}
            >
              <div
                className={`flex items-center space-x-1 px-2 py-1 rounded-full shadow-md border-2 ${
                  isSelected
                    ? 'bg-[#FA8A34] text-white border-white'
                    : 'bg-white text-neutral-800 border-[#FA8A34]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-[10px] font-extrabold whitespace-nowrap">{item.name}</span>
              </div>
              <div
                className={`w-2.5 h-2.5 rotate-45 mx-auto -mt-1.5 ${
                  isSelected ? 'bg-[#FA8A34]' : 'bg-white border-r border-b border-[#FA8A34]'
                }`}
              />
            </button>
          )
        })}

        {/* Floating Distance Badge */}
        <div
          style={{ left: `${(userX + activeX) / 2}%`, top: `${(userY + activeY) / 2}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
        >
          <div className="px-2.5 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full shadow-lg flex items-center space-x-1">
            <Navigation size={10} className="rotate-45" />
            <span>{pet.distance || '0.5 km'}</span>
          </div>
        </div>
      </div>

      {/* Floating Bottom Pet & Location Card */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div
          className={`rounded-3xl p-4 shadow-xl border backdrop-blur-md transition-all ${
            darkMode ? 'bg-[#201C1A]/95 border-neutral-700 text-white' : 'bg-white/95 border-neutral-200 text-[#222222]'
          }`}
        >
          <div className="flex items-center space-x-3 mb-3">
            <img
              src={pet.sellerAvatar}
              alt={pet.sellerName}
              className="w-11 h-11 rounded-full object-cover border-2 border-[#FA8A34]"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-extrabold text-sm truncate">{pet.sellerName}</h3>
              <p className="text-xs text-[#FA8A34] font-semibold truncate">
                {pet.name}, {pet.breed}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 bg-orange-100 text-[#FA8A34] rounded-full">
                {pet.age}
              </span>
            </div>
          </div>

          <div className="space-y-1 text-xs text-neutral-500 py-1.5 border-t border-b border-neutral-100 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-1.5 font-medium text-neutral-600 dark:text-neutral-300">
                <MapPin size={14} className="text-[#FA8A34]" />
                <span className="truncate">{pet.sellerAddress}</span>
              </span>
              <span className="font-bold text-neutral-800 dark:text-white shrink-0">
                {pet.distance || '0.5 km'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-1.5 text-neutral-500">
                <Clock size={14} className="text-[#FA8A34]" />
                <span>Estimated Arrival</span>
              </span>
              <span className="font-bold text-neutral-800 dark:text-white">
                {pet.travelTime || '8-15 min'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-3">
            <button
              onClick={() => onChatSeller(pet)}
              className="py-2.5 px-3 rounded-full border-2 border-[#FA8A34] text-[#FA8A34] text-xs font-bold hover:bg-orange-50 active:scale-95 transition-all flex items-center justify-center space-x-1"
            >
              <MessageSquare size={14} />
              <span>Message</span>
            </button>
            <button
              onClick={() => onContinuePet(pet)}
              className="py-2.5 px-3 rounded-full bg-[#FA8A34] hover:bg-[#E77520] text-white text-xs font-bold shadow-md active:scale-95 transition-all flex items-center justify-center space-x-1"
            >
              <span>{pet.type === 'adoption' ? `Adopt ${pet.name}` : `Buy ${pet.name}`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
