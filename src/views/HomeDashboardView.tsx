import React from 'react'
import { Heart, Bell, Search, PawPrint, Store, ShoppingBag, Stethoscope, BookOpen } from 'lucide-react'
import { UserProfile, PetListing, BlogPost, MarketplaceTab } from '../types'

interface HomeDashboardViewProps {
  user: UserProfile
  pets: PetListing[]
  blogs: BlogPost[]
  onOpenMarketplace: (tab?: MarketplaceTab) => void
  onOpenPetDetail: (pet: PetListing) => void
  onOpenFavorites: () => void
  onOpenNotifications: () => void
  onOpenServices: () => void
  onOpenSell: () => void
  onOpenBlog: (blog?: BlogPost) => void
  onToggleFavorite: (petId: string) => void
  unreadNotifsCount: number
  darkMode?: boolean
}

export const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  user,
  pets,
  blogs,
  onOpenMarketplace,
  onOpenPetDetail,
  onOpenFavorites,
  onOpenNotifications,
  onOpenServices,
  onOpenSell,
  onOpenBlog,
  onToggleFavorite,
  unreadNotifsCount,
  darkMode = false
}) => {
  const featuredPets = pets.slice(0, 6)

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto pb-6 ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      {/* Header with Warm Peach Background */}
      <div className={`px-5 pt-4 pb-6 rounded-b-[28px] shadow-sm ${darkMode ? 'bg-[#25201E]' : 'bg-[#FDD9B5]'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <div>
              <div className="flex items-center space-x-1.5">
                <p className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-[#7D5A40]'}`}>
                  Good to see you!
                </p>
                <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FA8A34] text-white">
                  {user.role}
                </span>
              </div>
              <h2 className={`text-base font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-[#3D1E0B]'}`}>
                {user.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenFavorites}
              aria-label="Open Favorites"
              className={`p-2.5 rounded-full transition-transform active:scale-95 ${
                darkMode ? 'bg-[#312B28] text-white' : 'bg-white/80 text-[#3D1E0B] hover:bg-white'
              }`}
            >
              <Heart size={20} strokeWidth={2.2} />
            </button>

            <button
              onClick={onOpenNotifications}
              aria-label="Open Notifications"
              className={`p-2.5 rounded-full relative transition-transform active:scale-95 ${
                darkMode ? 'bg-[#312B28] text-white' : 'bg-white/80 text-[#3D1E0B] hover:bg-white'
              }`}
            >
              <Bell size={20} strokeWidth={2.2} />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
          </div>
        </div>

        {/* Global Search Bar */}
        <div
          onClick={() => onOpenMarketplace('FOR SALE')}
          className="w-full bg-white rounded-full px-4 py-3 flex items-center space-x-3 shadow-sm cursor-pointer border border-[#F0D0B0] hover:border-[#FA8A34] transition-all"
        >
          <Search size={18} className="text-neutral-400" />
          <span className="text-xs font-medium text-neutral-400 select-none">
            Looking to have a new pet or goodies?
          </span>
        </div>
      </div>

      {/* 4 Quick Action Category Buttons */}
      <div className="px-5 pt-6">
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => onOpenMarketplace('FOR ADOPTION')}
            className="flex flex-col items-center group active:scale-95 transition-transform"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xs transition-colors ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-[#F2D7C2] group-hover:border-[#FA8A34]'
            }`}>
              <PawPrint size={28} className="text-[#FA8A34]" strokeWidth={2.2} />
            </div>
            <span className={`text-xs font-bold mt-2 ${darkMode ? 'text-neutral-300' : 'text-[#FA8A34]'}`}>
              Adopt
            </span>
          </button>

          <button
            onClick={onOpenSell}
            className="flex flex-col items-center group active:scale-95 transition-transform"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xs transition-colors ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-[#F2D7C2] group-hover:border-[#FA8A34]'
            }`}>
              <Store size={28} className="text-[#FA8A34]" strokeWidth={2.2} />
            </div>
            <span className={`text-xs font-bold mt-2 ${darkMode ? 'text-neutral-300' : 'text-[#FA8A34]'}`}>
              Sell
            </span>
          </button>

          <button
            onClick={() => onOpenMarketplace('PRODUCT')}
            className="flex flex-col items-center group active:scale-95 transition-transform"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xs transition-colors ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-[#F2D7C2] group-hover:border-[#FA8A34]'
            }`}>
              <ShoppingBag size={28} className="text-[#FA8A34]" strokeWidth={2.2} />
            </div>
            <span className={`text-xs font-bold mt-2 ${darkMode ? 'text-neutral-300' : 'text-[#FA8A34]'}`}>
              Products
            </span>
          </button>

          <button
            onClick={onOpenServices}
            className="flex flex-col items-center group active:scale-95 transition-transform"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xs transition-colors ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-[#F2D7C2] group-hover:border-[#FA8A34]'
            }`}>
              <Stethoscope size={28} className="text-[#FA8A34]" strokeWidth={2.2} />
            </div>
            <span className={`text-xs font-bold mt-2 ${darkMode ? 'text-neutral-300' : 'text-[#FA8A34]'}`}>
              Services
            </span>
          </button>
        </div>
      </div>

      {/* Pet Services Banner Section (Original Grooming Image) */}
      <div className="px-5 mt-7">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-extrabold text-base tracking-tight">Pet Services</h3>
          <button
            onClick={onOpenServices}
            className="text-xs font-semibold text-neutral-500 hover:text-[#FA8A34] transition-colors"
          >
            See more
          </button>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden shadow-sm h-44 group cursor-pointer"
          onClick={onOpenServices}
        >
          <img
            src="/assets/service_grooming.jpg"
            alt="PawMobile Grooming PH"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-end justify-between p-4">
            <div className="text-white pr-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FA8A34] px-2 py-0.5 rounded-full">
                Home Service
              </span>
              <h4 className="font-extrabold text-sm mt-1">PawMobile Grooming PH</h4>
              <p className="text-[11px] text-white/80">Mobile spa, vet care &amp; training</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onOpenServices()
              }}
              className="px-4 py-2 bg-white/95 hover:bg-white text-[#FA8A34] text-xs font-extrabold rounded-xl shadow-md transition-all active:scale-95 shrink-0"
            >
              Read More
            </button>
          </div>
        </div>
      </div>

      {/* You Might Like Section */}
      <div className="px-5 mt-7">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-extrabold text-base tracking-tight">You might like</h3>
          <button
            onClick={() => onOpenMarketplace('FOR ADOPTION')}
            className="text-xs font-semibold text-neutral-500 hover:text-[#FA8A34] transition-colors"
          >
            See more
          </button>
        </div>

        <div className="flex space-x-3.5 overflow-x-auto pb-3 -mx-5 px-5 scrollbar-none">
          {featuredPets.map((pet) => (
            <div
              key={pet.id}
              onClick={() => onOpenPetDetail(pet)}
              className={`min-w-[155px] w-[155px] rounded-2xl p-2.5 border shadow-xs cursor-pointer transition-all hover:-translate-y-1 ${
                darkMode ? 'bg-[#221D1B] border-neutral-700' : 'bg-white border-neutral-200/80'
              }`}
            >
              <div className="relative w-full h-36 rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleFavorite(pet.id)
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-white/85 hover:bg-white rounded-full text-neutral-700 shadow-xs transition-transform active:scale-90"
                >
                  <Heart
                    size={15}
                    className={pet.isFavorite ? 'fill-red-500 text-red-500' : 'text-neutral-700'}
                  />
                </button>
              </div>

              <div className="mt-2.5">
                <h4 className="font-bold text-sm truncate">{pet.name}</h4>
                <p className="text-[11px] text-neutral-400 truncate">
                  {pet.age} • {pet.sex}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#FA8A34]">
                    {pet.price === 0 ? 'FREE' : `₱${pet.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pet Care Knowledge Hub (from Written Report) */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <BookOpen size={17} className="text-[#FA8A34]" />
            <h3 className="font-extrabold text-base tracking-tight">Pet Care Hub</h3>
          </div>
          <button
            onClick={() => onOpenBlog()}
            className="text-xs font-semibold text-neutral-500 hover:text-[#FA8A34] transition-colors"
          >
            All guides
          </button>
        </div>

        <div className="flex space-x-3.5 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-none">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              onClick={() => onOpenBlog(blog)}
              className={`min-w-[240px] w-[240px] rounded-2xl overflow-hidden border shadow-xs cursor-pointer transition-all hover:shadow-md ${
                darkMode ? 'bg-[#221D1B] border-neutral-700' : 'bg-white border-neutral-200/80'
              }`}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-28 object-cover"
              />
              <div className="p-3">
                <h4 className="font-bold text-xs line-clamp-1">{blog.title}</h4>
                <p className="text-[11px] text-neutral-400 line-clamp-2 mt-1 leading-snug">
                  {blog.summary}
                </p>
                <span className="text-[10px] font-bold text-[#FA8A34] mt-2 inline-block">
                  {blog.readTime} →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
