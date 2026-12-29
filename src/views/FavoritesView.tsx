import React, { useState } from 'react'
import { ArrowLeft, Trash2, ShoppingBag, Star } from 'lucide-react'
import { PetListing, ProductItem, ServiceItem } from '../types'

interface FavoritesViewProps {
  favoritePets: PetListing[]
  favoriteProducts: ProductItem[]
  services: ServiceItem[]
  onBack: () => void
  onOpenPetDetail: (pet: PetListing) => void
  onOpenProductDetail: (prod: ProductItem) => void
  onAddToCart: (prod: ProductItem) => void
  onRemoveFavoriteProduct: (id: string) => void
  onRemoveFavoritePet: (id: string) => void
  onBookService: (service: ServiceItem) => void
  onCheckout: () => void
  darkMode?: boolean
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoritePets,
  favoriteProducts,
  services,
  onBack,
  onOpenPetDetail,
  onOpenProductDetail,
  onAddToCart,
  onRemoveFavoriteProduct,
  onRemoveFavoritePet,
  onBookService,
  onCheckout,
  darkMode = false
}) => {
  const [activeTab, setActiveTab] = useState<'PETS' | 'SERVICES' | 'PRODUCTS'>('PRODUCTS')

  const totalItems = favoriteProducts.length + favoritePets.length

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
          <div className="text-center">
            <h2 className="font-extrabold text-base tracking-tight">Favorites</h2>
            <p className="text-[11px] text-neutral-400 font-semibold">{totalItems} Items</p>
          </div>
          <div className="w-8" />
        </div>

        <div className="flex border-b border-neutral-100 dark:border-neutral-800 text-xs font-bold uppercase tracking-wider">
          {(['PETS', 'SERVICES', 'PRODUCTS'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 relative text-center transition-colors ${
                activeTab === tab
                  ? 'text-[#FA8A34]'
                  : darkMode
                  ? 'text-neutral-400'
                  : 'text-neutral-500'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FA8A34]" />
              )}
            </button>
          ))}
        </div>

        <div className="p-4 space-y-3">
          {activeTab === 'PRODUCTS' && (
            favoriteProducts.length === 0 ? (
              <p className="text-center text-xs text-neutral-400 py-12">No favorite products yet.</p>
            ) : (
              favoriteProducts.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => onOpenProductDetail(prod)}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between shadow-xs cursor-pointer ${
                    darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-16 h-16 rounded-xl object-contain bg-neutral-50 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs line-clamp-1">{prod.name}</h4>
                      <p className="text-[11px] text-neutral-400">{prod.category}</p>
                      <span className="text-xs font-extrabold text-[#FA8A34] mt-1 block">
                        ₱ {prod.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onAddToCart(prod)
                      }}
                      className="p-2 bg-orange-100 text-[#FA8A34] hover:bg-orange-200 rounded-xl transition-all"
                      title="Add to Bag"
                    >
                      <ShoppingBag size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onRemoveFavoriteProduct(prod.id)
                      }}
                      className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )
          )}

          {activeTab === 'PETS' && (
            favoritePets.length === 0 ? (
              <p className="text-center text-xs text-neutral-400 py-12">No favorite pets yet.</p>
            ) : (
              favoritePets.map((pet) => (
                <div
                  key={pet.id}
                  onClick={() => onOpenPetDetail(pet)}
                  className={`p-3 rounded-2xl border flex items-center justify-between shadow-xs cursor-pointer ${
                    darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm">{pet.name}</h4>
                      <p className="text-[11px] text-neutral-400">{pet.breed} • {pet.age}</p>
                      <span className="text-xs font-extrabold text-[#FA8A34] mt-1 block">
                        {pet.price === 0 ? 'FREE ADOPTION' : `₱ ${pet.price.toLocaleString('en-US')}`}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemoveFavoritePet(pet.id)
                    }}
                    className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )
          )}

          {activeTab === 'SERVICES' && (
            <div className="space-y-3">
              {services.slice(0, 2).map((serv) => (
                <div
                  key={serv.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between ${
                    darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={serv.image}
                      alt={serv.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs truncate">{serv.name}</h4>
                      <p className="text-[11px] text-neutral-400 truncate">{serv.serviceType}</p>
                      <span className="text-[11px] font-bold text-amber-500 flex items-center space-x-1 mt-0.5">
                        <Star size={11} className="fill-amber-400" />
                        <span>{serv.rating}</span>
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onBookService(serv)}
                    className="px-3 py-1.5 bg-[#FA8A34] text-white text-xs font-bold rounded-xl shrink-0"
                  >
                    Book
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-[#181514]">
        <div>
          <span className="text-[11px] text-neutral-400 block font-semibold">Favorites Value</span>
          <span className="text-base font-extrabold text-[#FA8A34]">
            ₱ {favoriteProducts.reduce((sum, p) => sum + p.price, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <button
          onClick={onCheckout}
          className="py-3 px-6 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold text-xs rounded-full shadow-md transition-all"
        >
          Check Out
        </button>
      </div>
    </div>
  )
}
