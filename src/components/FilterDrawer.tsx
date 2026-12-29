import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { FilterState, AnimalFilter } from '../types'

interface FilterDrawerProps {
  isOpen: boolean
  currentFilters: FilterState
  onClose: () => void
  onApply: (filter: FilterState) => void
  onReset: () => void
  darkMode?: boolean
}

export const defaultFilterState: FilterState = {
  sort: 'Recommendation',
  petType: 'All',
  animal: 'All',
  priceMin: 0,
  priceMax: 20000,
  ageRange: 'All',
  sizeWeight: 'All',
  location: 'All'
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  currentFilters,
  onClose,
  onApply,
  onReset,
  darkMode = false
}) => {
  const [sort, setSort] = useState<FilterState['sort']>(currentFilters.sort)
  const [petType, setPetType] = useState<FilterState['petType']>(currentFilters.petType)
  const [animal, setAnimal] = useState<AnimalFilter>(currentFilters.animal)
  const [priceMax, setPriceMax] = useState(currentFilters.priceMax)
  const [ageRange, setAgeRange] = useState<FilterState['ageRange']>(currentFilters.ageRange)
  const [sizeWeight, setSizeWeight] = useState<FilterState['sizeWeight']>(currentFilters.sizeWeight)
  const [location, setLocation] = useState(currentFilters.location)

  useEffect(() => {
    if (isOpen) {
      setSort(currentFilters.sort)
      setPetType(currentFilters.petType)
      setAnimal(currentFilters.animal)
      setPriceMax(currentFilters.priceMax)
      setAgeRange(currentFilters.ageRange)
      setSizeWeight(currentFilters.sizeWeight)
      setLocation(currentFilters.location)
    }
  }, [isOpen, currentFilters])

  if (!isOpen) return null

  const handleClear = () => {
    setSort('Recommendation')
    setPetType('All')
    setAnimal('All')
    setPriceMax(20000)
    setAgeRange('All')
    setSizeWeight('All')
    setLocation('All')
    onReset()
  }

  const handleApply = () => {
    onApply({
      sort,
      petType,
      animal,
      priceMin: 0,
      priceMax,
      ageRange,
      sizeWeight,
      location
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div
        className={`w-full max-w-md max-h-[85vh] rounded-t-3xl flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-300 ${
          darkMode ? 'bg-[#201C1A] text-white' : 'bg-white text-[#222222]'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="p-1 rounded-full text-neutral-400 hover:text-neutral-700"
            >
              <X size={20} />
            </button>
            <h3 className="font-extrabold text-lg">Filters</h3>
          </div>
          <button
            onClick={handleClear}
            className="text-xs font-bold text-[#FA8A34] hover:underline"
          >
            Clear All
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5 text-xs">
          {/* Sort */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Sort</label>
            <div className="flex flex-wrap gap-2">
              {(['Recommendation', 'Price: Low to High', 'Price: High to Low', 'Highest Rated', 'Newest'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSort(item)}
                  className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                    sort === item
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Listing Mode */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Listing Type</label>
            <div className="flex space-x-2">
              {(['All', 'Sale', 'Adoption'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPetType(mode)}
                  className={`flex-1 py-2 rounded-xl font-bold transition-all text-center ${
                    petType === mode
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Animal Species */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Species</label>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Cat', 'Dog', 'Hamster', 'Bird', 'Other'] as AnimalFilter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setAnimal(item)}
                  className={`px-3.5 py-2 rounded-xl font-bold transition-all text-center ${
                    animal === item
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="font-bold text-neutral-500">Max Price</label>
              <span className="font-bold text-[#FA8A34]">
                ₱0.00 - ₱{priceMax.toLocaleString('en-US')}.00
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="20000"
              step="500"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-[#FA8A34] cursor-pointer"
            />
          </div>

          {/* Age Range */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Age</label>
            <div className="flex space-x-2">
              {(['All', '0-1', '1-3', '3+'] as const).map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => setAgeRange(age)}
                  className={`flex-1 py-2 rounded-xl font-bold transition-all text-center ${
                    ageRange === age
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {age === 'All' ? 'Any' : `${age} yr`}
                </button>
              ))}
            </div>
          </div>

          {/* Size (Weight) */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Size (Weight)</label>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Under 4 Kg', '4-12 Kg', '12+ Kg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSizeWeight(sz)}
                  className={`px-3 py-2 rounded-xl font-bold transition-all text-center ${
                    sizeWeight === sz
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="font-bold text-neutral-500 block mb-2">Location</label>
            <div className="flex flex-wrap gap-2">
              {['All', 'Manila', 'Quezon City', 'Rizal', 'Makati', 'Taguig'].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocation(loc)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    location === loc
                      ? 'bg-[#FA8A34] text-white shadow-xs'
                      : darkMode
                      ? 'bg-[#2C2624] text-neutral-300 border border-neutral-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-neutral-100 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleApply}
            className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
          >
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  )
}
