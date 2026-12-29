import React, { useState } from 'react'
import { ArrowLeft, Heart, Star, MapPin, ShieldCheck } from 'lucide-react'
import { ProductItem, ReviewItem } from '../types'

interface ProductDetailViewProps {
  product: ProductItem
  onBack: () => void
  onToggleFavorite: (id: string) => void
  onAddToCart: (product: ProductItem) => void
  onBuyNow: (product: ProductItem) => void
  onAddReview: (productId: string, rating: number, comment: string) => void
  darkMode?: boolean
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onBack,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onAddReview,
  darkMode = false
}) => {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState('')

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    onAddReview(product.id, newRating, newComment.trim())
    setNewComment('')
    setShowReviewForm(false)
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        <div className="px-4 py-3 flex items-center justify-between sticky top-0 bg-inherit z-20 border-b border-neutral-100 dark:border-neutral-800">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
          </button>
          <h2 className="font-extrabold text-base tracking-tight">Product</h2>
          <button
            onClick={() => onToggleFavorite(product.id)}
            className="p-2 -mr-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Heart
              size={22}
              className={product.isFavorite ? 'fill-red-500 text-red-500' : darkMode ? 'text-white' : 'text-neutral-800'}
            />
          </button>
        </div>

        <div className="px-6 pt-4 pb-2">
          <div className="w-full h-72 rounded-3xl bg-neutral-50 flex items-center justify-center p-4 border border-neutral-100">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain drop-shadow-sm"
            />
          </div>
        </div>

        <div className="px-6 py-3 space-y-4">
          <div>
            <h1 className="text-xl font-extrabold font-brand tracking-tight leading-snug">
              {product.name}
            </h1>
            <p className="text-xs text-neutral-400 font-semibold mt-0.5">
              {product.category} • {product.size}
            </p>
          </div>

          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-extrabold text-[#FA8A34]">
              ₱ {product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-neutral-400 line-through">
                ₱ {product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            )}
          </div>

          <div className="border-t border-neutral-100 dark:border-neutral-800 pt-3">
            <h3 className="font-extrabold text-xs mb-1.5">Description</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Seller Store Badge */}
          <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-orange-50/60 border-orange-100'
          }`}>
            <div className="flex items-center space-x-3">
              <img
                src={product.sellerAvatar}
                alt={product.sellerName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center space-x-1">
                  <h4 className="font-bold text-xs">{product.sellerName}</h4>
                  <ShieldCheck size={13} className="text-green-600" />
                </div>
                <p className="text-[11px] text-neutral-500 flex items-center space-x-1">
                  <MapPin size={11} className="text-[#FA8A34]" />
                  <span>{product.sellerAddress}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1 px-2 py-1 bg-white dark:bg-[#181514] rounded-lg border border-neutral-100 dark:border-neutral-700 shadow-2xs">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold">{product.sellerRating}</span>
            </div>
          </div>

          {/* Product Reviews */}
          <div className="pt-2 pb-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-extrabold text-xs">Customer Reviews ({product.reviews?.length || 0})</h3>
              <button
                type="button"
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="text-xs font-bold text-[#FA8A34] hover:underline"
              >
                {showReviewForm ? 'Cancel' : '+ Write Review'}
              </button>
            </div>

            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className={`p-3 rounded-2xl border mb-3 space-y-2 ${
                darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-orange-50/50 border-orange-100'
              }`}>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setNewRating(star)}>
                      <Star
                        size={17}
                        className={star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  placeholder="Share product feedback..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  className={`w-full p-2 rounded-xl border text-xs focus:outline-none ${
                    darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                  }`}
                />
                <button type="submit" className="px-4 py-1.5 bg-[#FA8A34] text-white text-xs font-bold rounded-full">
                  Post Review
                </button>
              </form>
            )}

            <div className="space-y-2">
              {(product.reviews || []).map((rev: ReviewItem) => (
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
                  <p className="text-neutral-500 dark:text-neutral-300">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dual Bottom Actions */}
      <div className="p-5 border-t border-neutral-100 dark:border-neutral-800 grid grid-cols-2 gap-3 safe-bottom bg-white dark:bg-[#181514]">
        <button
          onClick={() => onAddToCart(product)}
          className="py-3 px-4 rounded-full border-2 border-[#FA8A34] text-[#FA8A34] font-bold text-xs hover:bg-orange-50 active:scale-95 transition-all text-center"
        >
          Add to bag
        </button>

        <button
          onClick={() => onBuyNow(product)}
          className="py-3 px-4 rounded-full bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold text-xs shadow-md transition-all text-center"
        >
          Check Out
        </button>
      </div>
    </div>
  )
}
