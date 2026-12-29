import React, { useState } from 'react'
import { ArrowLeft, Heart, MapPin, ChevronRight, MessageSquare, Star, ShieldCheck } from 'lucide-react'
import { PetListing, ReviewItem } from '../types'

interface PetDetailViewProps {
  pet: PetListing
  onBack: () => void
  onToggleFavorite: (petId: string) => void
  onChatSeller: (pet: PetListing) => void
  onContinue: (pet: PetListing) => void
  onViewLocation: (pet: PetListing) => void
  onAddReview: (petId: string, rating: number, comment: string) => void
  darkMode?: boolean
}

export const PetDetailView: React.FC<PetDetailViewProps> = ({
  pet,
  onBack,
  onToggleFavorite,
  onChatSeller,
  onContinue,
  onViewLocation,
  onAddReview,
  darkMode = false
}) => {
  const isAdoption = pet.type === 'adoption'
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState('')

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    onAddReview(pet.id, newRating, newComment.trim())
    setNewComment('')
    setShowReviewForm(false)
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        {/* Top App Bar */}
        <div className="px-4 py-3 flex items-center justify-between sticky top-0 bg-inherit z-20">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
          </button>

          <h2 className="font-extrabold text-base tracking-tight">
            {isAdoption ? 'Adopt a Pet' : 'Purchase a Pet'}
          </h2>

          <button
            onClick={() => onToggleFavorite(pet.id)}
            className="p-2 -mr-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Heart
              size={22}
              className={pet.isFavorite ? 'fill-red-500 text-red-500' : darkMode ? 'text-white' : 'text-neutral-800'}
            />
          </button>
        </div>

        {/* Hero Pet Image */}
        <div className="px-5 pt-1 pb-4">
          <div className="w-full h-72 rounded-3xl overflow-hidden shadow-sm bg-neutral-100">
            <img
              src={pet.image}
              alt={pet.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Title & Price Header */}
        <div className="px-6 py-2">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight font-brand">{pet.name}</h1>
              <p className="text-sm text-neutral-500 font-medium">{pet.breed}</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-extrabold text-[#FA8A34]">
                {pet.price === 0 ? 'FREE' : `₱ ${pet.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
              </span>
            </div>
          </div>

          <div className="my-4 border-t border-neutral-100 dark:border-neutral-800" />

          {/* 3 Pill Stats: Age, Sex, Weight */}
          <div className="grid grid-cols-3 gap-2 py-1 text-center">
            <div>
              <span className="block text-[11px] font-semibold text-neutral-400">Age</span>
              <span className="text-sm font-extrabold">{pet.age}</span>
            </div>
            <div className="border-x border-neutral-100 dark:border-neutral-800">
              <span className="block text-[11px] font-semibold text-neutral-400">Sex</span>
              <span className="text-sm font-extrabold">{pet.sex}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-neutral-400">Weight</span>
              <span className="text-sm font-extrabold">{pet.weight}</span>
            </div>
          </div>

          <div className="my-4 border-t border-neutral-100 dark:border-neutral-800" />

          {/* Description */}
          <div className="space-y-1.5">
            <h3 className="font-extrabold text-sm">Description</h3>
            <p className="text-xs text-neutral-600 leading-relaxed dark:text-neutral-300">
              {pet.description}
            </p>
          </div>

          {/* Seller Verification & Rating Card */}
          <div className={`mt-5 p-3.5 rounded-2xl border flex items-center justify-between ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200/80'
          }`}>
            <div className="flex items-center space-x-3">
              <img
                src={pet.sellerAvatar}
                alt={pet.sellerName}
                className="w-10 h-10 rounded-full object-cover border border-neutral-200"
              />
              <div>
                <div className="flex items-center space-x-1">
                  <h4 className="text-xs font-extrabold">{pet.sellerName}</h4>
                  {pet.isVerifiedSeller && (
                    <span title="Verified Seller">
                      <ShieldCheck size={14} className="text-green-600" />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-neutral-400">Verified Pet Caregiver</p>
              </div>
            </div>
            <div className="flex items-center space-x-1 px-2.5 py-1 bg-white dark:bg-[#181514] rounded-xl border border-neutral-200 dark:border-neutral-700">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-extrabold">{pet.sellerRating}</span>
            </div>
          </div>

          {/* Location Link */}
          {pet.sellerAddress && (
            <div
              onClick={() => onViewLocation(pet)}
              className="mt-3 flex items-center space-x-3 p-3.5 rounded-2xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-100 dark:border-orange-900/40 cursor-pointer hover:bg-orange-100/70 transition-all active:scale-[0.99]"
            >
              <div className="w-9 h-9 rounded-full bg-[#FA8A34] text-white flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {pet.sellerName}’s Address
                </p>
                <p className="text-[11px] text-[#FA8A34] font-semibold underline truncate">
                  {pet.sellerAddress}
                </p>
              </div>
              <ChevronRight size={18} className="text-neutral-400 shrink-0" />
            </div>
          )}

          {/* Trust & Transparency: Ratings & Reviews */}
          <div className="mt-5 pb-4">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="font-extrabold text-sm">Seller Reviews ({pet.reviews?.length || 0})</h3>
              <button
                type="button"
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="text-xs font-bold text-[#FA8A34] hover:underline"
              >
                {showReviewForm ? 'Cancel' : '+ Add Review'}
              </button>
            </div>

            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className={`p-3 rounded-2xl border mb-3 space-y-2.5 ${
                darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-orange-50/50 border-orange-100'
              }`}>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-0.5"
                    >
                      <Star
                        size={18}
                        className={star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  placeholder="Share your experience with this seller..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:ring-1 focus:ring-[#FA8A34] ${
                    darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                  }`}
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#FA8A34] text-white text-xs font-bold rounded-full"
                >
                  Post Review
                </button>
              </form>
            )}

            <div className="space-y-2">
              {(pet.reviews || []).map((rev: ReviewItem) => (
                <div
                  key={rev.id}
                  className={`p-3 rounded-2xl border text-xs ${
                    darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold">{rev.authorName}</span>
                    <span className="flex items-center space-x-0.5 text-amber-500 font-bold">
                      <Star size={11} className="fill-amber-400" />
                      <span>{rev.rating}.0</span>
                    </span>
                  </div>
                  <p className="text-neutral-500 dark:text-neutral-300 leading-snug">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dual Bottom Buttons: Chat Seller | Continue */}
      <div className="p-5 border-t border-neutral-100 dark:border-neutral-800 grid grid-cols-2 gap-3 safe-bottom bg-white dark:bg-[#181514]">
        <button
          onClick={() => onChatSeller(pet)}
          className="py-3 px-4 rounded-full border-2 border-[#FA8A34] text-[#FA8A34] font-bold text-sm hover:bg-orange-50 active:scale-95 transition-all text-center flex items-center justify-center space-x-1.5"
        >
          <MessageSquare size={16} />
          <span>Chat Seller</span>
        </button>

        <button
          onClick={() => onContinue(pet)}
          className="py-3 px-4 rounded-full bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold text-sm shadow-md transition-all text-center"
        >
          {isAdoption ? 'Continue' : 'Purchase'}
        </button>
      </div>
    </div>
  )
}
