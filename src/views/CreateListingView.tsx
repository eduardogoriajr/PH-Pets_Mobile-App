import React, { useState, useRef } from 'react'
import { ArrowLeft, Camera, MapPin } from 'lucide-react'
import { PetListing, ProductItem, UserProfile } from '../types'

interface CreateListingViewProps {
  initialType?: 'adoption' | 'sale'
  user: UserProfile
  onBack: () => void
  onCreatePetListing: (newPet: PetListing) => void
  onCreateProductListing: (newProduct: ProductItem) => void
  darkMode?: boolean
}

export const CreateListingView: React.FC<CreateListingViewProps> = ({
  initialType = 'adoption',
  user,
  onBack,
  onCreatePetListing,
  onCreateProductListing,
  darkMode = false
}) => {
  const [categoryKind, setCategoryKind] = useState<'pet' | 'product'>('pet')
  const [animal, setAnimal] = useState<'Cat' | 'Dog' | 'Hamster' | 'Bird' | 'Other'>('Cat')
  const [breed, setBreed] = useState('Tabby Cat')
  const [name, setName] = useState('Kot')
  const [listingType, setListingType] = useState<'adoption' | 'sale'>(initialType)
  const [age, setAge] = useState('1 Year old')
  const [sex, setSex] = useState<'Male' | 'Female'>('Male')
  const [weight, setWeight] = useState('6.5 Kg')
  const [price, setPrice] = useState('0')
  const [productCat, setProductCat] = useState<ProductItem['category']>('Dog Food')
  const [productSize, setProductSize] = useState('1.5Kg')
  const [additionalInfo, setAdditionalInfo] = useState(
    'Friendly, litter-trained, calm and loves cuddles. Ready for immediate pickup.'
  )
  const [address, setAddress] = useState(user.address || '24 Sampalok st. Manila')
  const [isEditingAddress, setIsEditingAddress] = useState(false)
  const [imagePreview, setImagePreview] = useState('/assets/pet_kot.jpg')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleKindChange = (kind: 'pet' | 'product') => {
    setCategoryKind(kind)
    if (kind === 'product') {
      setImagePreview('/assets/product_dog_food.svg')
      setName('Organic Pet Treats')
      setPrice('450')
      setAdditionalInfo('Freshly packed healthy pet treats made with natural ingredients.')
    } else {
      setImagePreview('/assets/pet_kot.jpg')
      setName('Kot')
      setPrice('0')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (categoryKind === 'product') {
      const createdProd: ProductItem = {
        id: `prod_${Date.now()}`,
        name: name.trim(),
        category: productCat,
        animal: productCat === 'Cat Food' ? 'Cat' : 'Dog',
        price: parseFloat(price) || 299,
        size: productSize,
        image: imagePreview,
        description: additionalInfo,
        sellerName: user.name,
        sellerAvatar: user.avatar,
        sellerAddress: address,
        sellerRating: 5.0,
        isFavorite: false
      }
      onCreateProductListing(createdProd)
      return
    }

    const numericWeight = parseFloat(weight) || 5
    const createdPet: PetListing = {
      id: `pet_${Date.now()}`,
      name: name.trim(),
      type: listingType,
      animal,
      breed: breed.trim() || animal,
      age: age.trim() || '1 Year old',
      ageYears: 1,
      sex,
      weight: weight.trim() || '5 Kg',
      weightKg: numericWeight,
      price: listingType === 'adoption' ? 0 : parseFloat(price) || 0,
      image: imagePreview,
      description: additionalInfo,
      sellerName: user.name,
      sellerAvatar: user.avatar,
      sellerAddress: address,
      sellerLocationCity: address.includes('Rizal') ? 'Rizal' : 'Manila',
      sellerPhone: user.phone,
      sellerRating: 5.0,
      isVerifiedSeller: user.isVerifiedSeller,
      distance: '0.7 km',
      travelTime: '10 min',
      mapX: 48,
      mapY: 50,
      isFavorite: false,
      createdDate: 'Today'
    }

    onCreatePetListing(createdPet)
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
          <h2 className="font-extrabold text-base tracking-tight">New Listing</h2>
          <div className="w-8" />
        </div>

        {/* Hero Photo Upload / Preview */}
        <div className="px-5 pt-4 pb-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative w-full h-56 rounded-3xl overflow-hidden shadow-sm bg-neutral-100 group cursor-pointer"
          >
            <img
              src={imagePreview}
              alt="Listing preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="px-4 py-2 bg-white text-neutral-800 font-bold text-xs rounded-full shadow-md flex items-center space-x-1.5">
                <Camera size={14} />
                <span>Upload Photo</span>
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                fileInputRef.current?.click()
              }}
              className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/70 text-white text-[11px] font-bold rounded-full flex items-center space-x-1"
            >
              <Camera size={12} />
              <span>Choose Photo</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {/* What are you Listing: Pet vs Product */}
          <div>
            <label className="block font-bold text-neutral-500 mb-1.5">What are you Listing</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleKindChange('pet')}
                className={`py-2.5 rounded-xl font-bold border transition-all ${
                  categoryKind === 'pet'
                    ? 'bg-[#FA8A34] text-white border-[#FA8A34]'
                    : darkMode
                    ? 'bg-[#25201E] text-neutral-300 border-neutral-700'
                    : 'bg-white text-neutral-600 border-neutral-200'
                }`}
              >
                Pet (Sale / Adoption)
              </button>
              <button
                type="button"
                onClick={() => handleKindChange('product')}
                className={`py-2.5 rounded-xl font-bold border transition-all ${
                  categoryKind === 'product'
                    ? 'bg-[#FA8A34] text-white border-[#FA8A34]'
                    : darkMode
                    ? 'bg-[#25201E] text-neutral-300 border-neutral-700'
                    : 'bg-white text-neutral-600 border-neutral-200'
                }`}
              >
                Pet Product
              </button>
            </div>
          </div>

          {categoryKind === 'pet' ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Species</label>
                  <select
                    value={animal}
                    onChange={(e) => setAnimal(e.target.value as PetListing['animal'])}
                    className={`w-full p-3 rounded-xl border font-bold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  >
                    <option value="Cat">Cat</option>
                    <option value="Dog">Dog</option>
                    <option value="Hamster">Hamster</option>
                    <option value="Bird">Bird</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Breed</label>
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    required
                    className={`w-full p-3 rounded-xl border font-bold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-500 mb-1">Pet Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={`w-full p-3 rounded-xl border font-bold ${
                    darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                  }`}
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Age</label>
                  <input
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className={`w-full p-2.5 rounded-xl border font-semibold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Sex</label>
                  <select
                    value={sex}
                    onChange={(e) => setSex(e.target.value as 'Male' | 'Female')}
                    className={`w-full p-2.5 rounded-xl border font-semibold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Weight</label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className={`w-full p-2.5 rounded-xl border font-semibold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block font-bold text-neutral-500 mb-1">Product Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={`w-full p-3 rounded-xl border font-bold ${
                    darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                  }`}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Category</label>
                  <select
                    value={productCat}
                    onChange={(e) => setProductCat(e.target.value as ProductItem['category'])}
                    className={`w-full p-3 rounded-xl border font-bold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  >
                    <option value="Dog Food">Dog Food</option>
                    <option value="Cat Food">Cat Food</option>
                    <option value="Pet Toys">Pet Toys</option>
                    <option value="Grooming">Grooming</option>
                    <option value="Bedding">Bedding</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-500 mb-1">Size / Pack</label>
                  <input
                    type="text"
                    value={productSize}
                    onChange={(e) => setProductSize(e.target.value)}
                    className={`w-full p-3 rounded-xl border font-bold ${
                      darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                    }`}
                  />
                </div>
              </div>
            </>
          )}

          {/* Price */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-neutral-500">Price</label>
              {categoryKind === 'pet' && (
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      setListingType('adoption')
                      setPrice('0')
                    }}
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                      listingType === 'adoption' ? 'bg-[#FA8A34] text-white' : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    Free Adoption
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setListingType('sale')
                      if (price === '0') setPrice('4999')
                    }}
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                      listingType === 'sale' ? 'bg-[#FA8A34] text-white' : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    For Sale
                  </button>
                </div>
              )}
            </div>

            <div className={`p-3.5 rounded-2xl border flex items-center ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
            }`}>
              {categoryKind === 'pet' && listingType === 'adoption' ? (
                <span className="font-extrabold text-[#FA8A34]">FOR ADOPTION - FREE</span>
              ) : (
                <div className="flex items-center space-x-1.5 w-full">
                  <span className="font-bold text-neutral-500">₱</span>
                  <input
                    type="number"
                    placeholder="Enter price (e.g. 4999.00)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    min="1"
                    className="font-bold bg-transparent focus:outline-none w-full text-[#FA8A34]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-neutral-500 mb-1">Additional Information</label>
            <textarea
              rows={2}
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              className={`w-full p-3 rounded-2xl border font-medium focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
                darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
              }`}
            />
          </div>

          {/* Inline Address Editor */}
          <div className="p-3 rounded-2xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-100 dark:border-orange-900/40">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5 flex-1 min-w-0">
                <MapPin size={18} className="text-[#FA8A34] shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-neutral-800 dark:text-neutral-200 block">Your Address</span>
                  {isEditingAddress ? (
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full mt-1 px-2 py-1 text-xs rounded-lg border border-orange-200 bg-white text-neutral-800"
                    />
                  ) : (
                    <p className="text-[11px] text-[#FA8A34] font-semibold truncate">{address}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingAddress(!isEditingAddress)}
                className="font-bold text-[#FA8A34] hover:underline ml-2 shrink-0"
              >
                {isEditingAddress ? 'Done' : 'Edit'}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-[0.98] text-white font-bold text-sm rounded-full shadow-md transition-all"
            >
              Create Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
