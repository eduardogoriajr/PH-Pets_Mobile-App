import React, { useState, useEffect } from 'react'
import { ArrowLeft, Search, SlidersHorizontal, Heart, Phone, Mail, Star, Plus, RotateCcw } from 'lucide-react'
import {
  PetListing,
  ProductItem,
  ServiceItem,
  MarketplaceTab,
  AnimalFilter,
  ProductFilter,
  ServiceFilter,
  FilterState
} from '../types'

interface MarketplaceViewProps {
  initialTab?: MarketplaceTab | 'SERVICES'
  pets: PetListing[]
  products: ProductItem[]
  services: ServiceItem[]
  filters: FilterState
  onResetFilters: () => void
  onBack: () => void
  onOpenPetDetail: (pet: PetListing) => void
  onOpenProductDetail: (prod: ProductItem) => void
  onAddToCart: (prod: ProductItem) => void
  onOpenFilterDrawer: () => void
  onToggleFavoritePet: (id: string) => void
  onToggleFavoriteProduct: (id: string) => void
  onBookService: (service: ServiceItem) => void
  darkMode?: boolean
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  initialTab = 'FOR SALE',
  pets,
  products,
  services,
  filters,
  onResetFilters,
  onBack,
  onOpenPetDetail,
  onOpenProductDetail,
  onAddToCart,
  onOpenFilterDrawer,
  onToggleFavoritePet,
  onToggleFavoriteProduct,
  onBookService,
  darkMode = false
}) => {
  const [activeTab, setActiveTab] = useState<MarketplaceTab | 'SERVICES'>(initialTab)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalFilter>('All')
  const [selectedProductCat, setSelectedProductCat] = useState<ProductFilter>('All')
  const [selectedServiceCat, setSelectedServiceCat] = useState<ServiceFilter>('All')

  useEffect(() => {
    setActiveTab(initialTab)
  }, [initialTab])

  useEffect(() => {
    if (filters.animal !== 'All') {
      setSelectedAnimal(filters.animal)
    }
    if (filters.petType === 'Sale') setActiveTab('FOR SALE')
    if (filters.petType === 'Adoption') setActiveTab('FOR ADOPTION')
  }, [filters])

  const activeFilterCount = [
    filters.sort !== 'Recommendation',
    filters.petType !== 'All',
    filters.animal !== 'All',
    filters.priceMax < 20000,
    filters.ageRange !== 'All',
    filters.sizeWeight !== 'All',
    filters.location !== 'All'
  ].filter(Boolean).length

  // Real Pet Filtering & Sorting
  const filteredPets = pets
    .filter((pet) => {
      const matchesTab = activeTab === 'FOR SALE' ? pet.type === 'sale' : pet.type === 'adoption'
      const animalToCheck = selectedAnimal !== 'All' ? selectedAnimal : filters.animal
      const matchesAnimal = animalToCheck === 'All' || pet.animal === animalToCheck
      const matchesPrice = pet.price >= filters.priceMin && pet.price <= filters.priceMax

      const matchesAge =
        filters.ageRange === 'All' ||
        (filters.ageRange === '0-1' && pet.ageYears <= 1) ||
        (filters.ageRange === '1-3' && pet.ageYears > 1 && pet.ageYears <= 3) ||
        (filters.ageRange === '3+' && pet.ageYears > 3)

      const matchesWeight =
        filters.sizeWeight === 'All' ||
        (filters.sizeWeight === 'Under 4 Kg' && pet.weightKg < 4) ||
        (filters.sizeWeight === '4-12 Kg' && pet.weightKg >= 4 && pet.weightKg <= 12) ||
        (filters.sizeWeight === '12+ Kg' && pet.weightKg > 12)

      const matchesLocation =
        filters.location === 'All' ||
        pet.sellerLocationCity.toLowerCase().includes(filters.location.toLowerCase()) ||
        pet.sellerAddress.toLowerCase().includes(filters.location.toLowerCase())

      const matchesSearch =
        searchQuery === '' ||
        pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.sellerAddress.toLowerCase().includes(searchQuery.toLowerCase())

      return (
        matchesTab &&
        matchesAnimal &&
        matchesPrice &&
        matchesAge &&
        matchesWeight &&
        matchesLocation &&
        matchesSearch
      )
    })
    .sort((a, b) => {
      if (filters.sort === 'Price: Low to High') return a.price - b.price
      if (filters.sort === 'Price: High to Low') return b.price - a.price
      if (filters.sort === 'Highest Rated') return b.sellerRating - a.sellerRating
      return 0
    })

  // Real Product Filtering & Sorting
  const filteredProducts = products
    .filter((p) => {
      const matchesCat = selectedProductCat === 'All' || p.category === selectedProductCat
      const matchesPrice = p.price <= filters.priceMax
      const matchesSearch =
        searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCat && matchesPrice && matchesSearch
    })
    .sort((a, b) => {
      if (filters.sort === 'Price: Low to High') return a.price - b.price
      if (filters.sort === 'Price: High to Low') return b.price - a.price
      if (filters.sort === 'Highest Rated') return b.sellerRating - a.sellerRating
      return 0
    })

  const filteredServices = services.filter((s) => {
    const matchesCat = selectedServiceCat === 'All' || s.category === selectedServiceCat
    const matchesSearch =
      searchQuery === '' ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.serviceType.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto pb-6 ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      {/* Top Search & Filter Bar */}
      <div className={`px-4 pt-3 pb-3 border-b sticky top-0 z-30 ${
        darkMode ? 'bg-[#201C1A] border-neutral-800' : 'bg-[#FDD9B5] border-[#F2D7C2]'
      }`}>
        <div className="flex items-center space-x-2">
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-black/5 active:scale-90 transition-transform"
          >
            <ArrowLeft size={20} className={darkMode ? 'text-white' : 'text-[#3D1E0B]'} />
          </button>

          <div className="flex-1 bg-white rounded-full px-3.5 py-2 flex items-center space-x-2.5 shadow-xs border border-neutral-200">
            <Search size={16} className="text-neutral-400" />
            <input
              type="text"
              placeholder={
                activeTab === 'PRODUCT'
                  ? 'Search pet food, toys, supplies...'
                  : activeTab === 'SERVICES'
                  ? 'Search pet grooming, vet, trainers...'
                  : 'Type of pet youre looking for'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-transparent focus:outline-none placeholder-neutral-400 text-neutral-800 font-medium"
            />
          </div>

          <button
            onClick={onOpenFilterDrawer}
            aria-label="Open Filters"
            className={`p-2.5 rounded-full border shadow-xs relative transition-transform active:scale-95 ${
              darkMode ? 'bg-[#2B2523] border-neutral-700 text-white' : 'bg-white border-[#F0D5BE] text-[#FA8A34]'
            }`}
          >
            <SlidersHorizontal size={18} strokeWidth={2.2} />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FA8A34] text-white text-[9px] font-extrabold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* 4 Segment Tabs */}
        <div className="flex items-center justify-around mt-3 border-b border-[#F0D5BE]/60 text-[11px] font-bold uppercase tracking-wider">
          {(['FOR SALE', 'FOR ADOPTION', 'PRODUCT', 'SERVICES'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 relative transition-colors ${
                activeTab === tab
                  ? 'text-[#FA8A34]'
                  : darkMode
                  ? 'text-neutral-400'
                  : 'text-[#7D5A40]'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FA8A34] rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="px-4 py-3 flex items-center space-x-2 overflow-x-auto scrollbar-none">
        {(activeTab === 'FOR SALE' || activeTab === 'FOR ADOPTION') && (
          (['All', 'Cat', 'Dog', 'Hamster', 'Bird', 'Other'] as AnimalFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedAnimal(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedAnimal === cat
                  ? 'bg-[#FA8A34] text-white shadow-xs'
                  : darkMode
                  ? 'bg-[#25201E] text-neutral-400 border border-neutral-700'
                  : 'bg-white text-neutral-600 border border-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))
        )}

        {activeTab === 'PRODUCT' && (
          (['All', 'Cat Food', 'Dog Food', 'Pet Toys', 'Grooming', 'Bedding'] as ProductFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedProductCat(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedProductCat === cat
                  ? 'bg-[#FA8A34] text-white shadow-xs'
                  : darkMode
                  ? 'bg-[#25201E] text-neutral-400 border border-neutral-700'
                  : 'bg-white text-neutral-600 border border-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))
        )}

        {activeTab === 'SERVICES' && (
          (['All', 'Grooming', 'Veterinarian', 'Trainers'] as ServiceFilter[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedServiceCat(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedServiceCat === cat
                  ? 'bg-[#FA8A34] text-white shadow-xs'
                  : darkMode
                  ? 'bg-[#25201E] text-neutral-400 border border-neutral-700'
                  : 'bg-white text-neutral-600 border border-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))
        )}
      </div>

      {/* Screen Title Banner + Active Filter Reset */}
      <div className="px-5 py-1 flex items-center justify-between">
        <div>
          {activeTab === 'FOR SALE' && (
            <h2 className="text-base font-extrabold tracking-tight">Find the best pet</h2>
          )}
          {activeTab === 'FOR ADOPTION' && (
            <h2 className="text-base font-extrabold tracking-tight">Pets looking for a new Home</h2>
          )}
          {activeTab === 'PRODUCT' && (
            <h2 className="text-base font-extrabold tracking-tight">
              Pet Essentials &amp; Food ({filteredProducts.length})
            </h2>
          )}
          {activeTab === 'SERVICES' && (
            <div>
              <h2 className="text-base font-extrabold tracking-tight">Services available</h2>
              <p className="text-xs text-neutral-400">Any services you have in mind?</p>
            </div>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            onClick={() => {
              setSelectedAnimal('All')
              setSearchQuery('')
              onResetFilters()
            }}
            className="flex items-center space-x-1 text-[11px] font-bold text-[#FA8A34] bg-orange-50 px-2.5 py-1 rounded-full"
          >
            <RotateCcw size={11} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Main Grid Content */}
      <div className="px-4 pt-3">
        {(activeTab === 'FOR SALE' || activeTab === 'FOR ADOPTION') && (
          filteredPets.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-sm font-bold text-neutral-500">No pets match these filters.</p>
              <button
                onClick={() => {
                  setSelectedAnimal('All')
                  setSearchQuery('')
                  onResetFilters()
                }}
                className="px-4 py-2 bg-[#FA8A34] text-white text-xs font-bold rounded-full"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5">
              {filteredPets.map((pet) => (
                <div
                  key={pet.id}
                  onClick={() => onOpenPetDetail(pet)}
                  className={`rounded-2xl p-2.5 border shadow-xs cursor-pointer transition-all hover:shadow-md ${
                    darkMode ? 'bg-[#221D1B] border-neutral-700' : 'bg-white border-neutral-200/80'
                  }`}
                >
                  <div className="relative w-full h-40 rounded-xl overflow-hidden bg-neutral-100">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavoritePet(pet.id)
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
                      <span className="text-[10px] font-bold text-neutral-400 flex items-center space-x-0.5">
                        <Star size={10} className="fill-amber-400 text-amber-400" />
                        <span>{pet.sellerRating}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* PRODUCTS GRID */}
        {activeTab === 'PRODUCT' && (
          <div className="grid grid-cols-2 gap-3.5">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => onOpenProductDetail(prod)}
                className={`rounded-2xl p-3 border shadow-xs cursor-pointer flex flex-col justify-between transition-all hover:shadow-md ${
                  darkMode ? 'bg-[#221D1B] border-neutral-700' : 'bg-white border-neutral-200/80'
                }`}
              >
                <div>
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-neutral-50 flex items-center justify-center p-1">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-contain"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavoriteProduct(prod.id)
                      }}
                      className="absolute top-2 right-2 p-1.5 bg-white/85 hover:bg-white rounded-full text-neutral-700 shadow-xs"
                    >
                      <Heart
                        size={15}
                        className={prod.isFavorite ? 'fill-red-500 text-red-500' : 'text-neutral-700'}
                      />
                    </button>
                  </div>

                  <div className="mt-2.5">
                    <h4 className="font-bold text-xs line-clamp-2 leading-snug">{prod.name}</h4>
                    <p className="text-[10px] text-neutral-400 mt-0.5">{prod.size} • {prod.category}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800">
                  <div>
                    <span className="text-xs font-extrabold text-[#FA8A34]">
                      ₱{prod.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    {prod.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through block">
                        ₱{prod.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onAddToCart(prod)
                    }}
                    className="p-1.5 bg-[#FA8A34] hover:bg-[#E77520] text-white rounded-lg transition-transform active:scale-90"
                    title="Add to Bag"
                  >
                    <Plus size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SERVICES DIRECTORY */}
        {activeTab === 'SERVICES' && (
          <div className="space-y-4">
            {filteredServices.map((serv) => (
              <div
                key={serv.id}
                className={`rounded-2xl overflow-hidden border shadow-xs transition-all ${
                  darkMode ? 'bg-[#221D1B] border-neutral-700' : 'bg-white border-neutral-200/80'
                }`}
              >
                <div className="h-44 w-full relative">
                  <img
                    src={serv.image}
                    alt={serv.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#FA8A34] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {serv.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 px-2 py-0.5 rounded-full flex items-center space-x-1 text-xs font-bold text-neutral-800">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span>{serv.rating}</span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-extrabold text-base">{serv.name}</h3>
                      <p className="text-xs text-[#FA8A34] font-semibold mt-0.5">{serv.serviceType}</p>
                    </div>
                    <span className="text-sm font-extrabold text-[#FA8A34]">
                      ₱{serv.price.toLocaleString('en-US')}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">{serv.description}</p>
                  <p className="text-[11px] text-neutral-400 mt-2">{serv.address}</p>

                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                    <div className="text-xs">
                      {serv.contactPhone && (
                        <div className="flex items-center space-x-1.5 text-neutral-600 dark:text-neutral-300 font-semibold">
                          <Phone size={13} className="text-[#FA8A34]" />
                          <span>{serv.contactPhone}</span>
                        </div>
                      )}
                      {serv.contactEmail && (
                        <div className="flex items-center space-x-1.5 text-neutral-500 dark:text-neutral-400 font-medium mt-1">
                          <Mail size={13} className="text-[#FA8A34]" />
                          <span>{serv.contactEmail}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => onBookService(serv)}
                      className="px-4 py-2 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
                    >
                      Book Service
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
