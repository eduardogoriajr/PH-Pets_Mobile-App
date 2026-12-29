import React from 'react'
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { CartItem } from '../types'

interface CartBagViewProps {
  cartItems: CartItem[]
  onBack: () => void
  onUpdateQuantity: (productId: string, delta: number) => void
  onRemoveItem: (productId: string) => void
  onProceedCheckout: () => void
  darkMode?: boolean
}

export const CartBagView: React.FC<CartBagViewProps> = ({
  cartItems,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
  darkMode = false
}) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div>
        {/* Top App Bar */}
        <div className="px-4 py-3 flex items-center justify-between border-b sticky top-0 bg-inherit z-20">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-colors"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
          </button>
          <div className="text-center">
            <h2 className="font-extrabold text-base tracking-tight">My Bag</h2>
            <p className="text-[11px] text-neutral-400 font-semibold">{totalItemsCount} Items</p>
          </div>
          <div className="w-8" />
        </div>

        {/* Cart Items List */}
        <div className="p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center text-[#FA8A34] mb-3">
                <ShoppingBag size={28} />
              </div>
              <h3 className="font-extrabold text-sm text-neutral-800 dark:text-neutral-200">Your bag is empty</h3>
              <p className="text-xs text-neutral-400 mt-1">Discover pet food, toys and essentials in the shop.</p>
            </div>
          ) : (
            cartItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className={`p-3.5 rounded-2xl border flex items-center justify-between shadow-xs transition-all ${
                  darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                }`}
              >
                <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                  <div className="w-16 h-16 rounded-xl bg-neutral-50 p-1 shrink-0 flex items-center justify-center border border-neutral-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0 pr-2">
                    <h4 className="font-bold text-xs truncate leading-snug">{product.name}</h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{product.category}</p>
                    <span className="text-xs font-extrabold text-neutral-800 dark:text-neutral-100 block mt-1">
                      ₱ {product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>

                    {/* Quantity Selector: [+] [1] [-] */}
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        className="w-6 h-6 rounded-full bg-[#FA8A34] text-white flex items-center justify-center hover:bg-[#E77520] active:scale-90 transition-transform shadow-2xs"
                      >
                        <Plus size={13} strokeWidth={2.5} />
                      </button>

                      <span className="text-xs font-bold w-5 text-center">{quantity}</span>

                      <button
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        className="w-6 h-6 rounded-full bg-neutral-200 text-neutral-600 flex items-center justify-center hover:bg-neutral-300 active:scale-90 transition-transform"
                      >
                        <Minus size={13} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Total & Delete */}
                <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                  <span className="text-xs font-extrabold text-[#FA8A34]">
                    ₱ {(product.price * quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>

                  <button
                    onClick={() => onRemoveItem(product.id)}
                    className="p-1.5 text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Sub Total & Checkout Button */}
      {cartItems.length > 0 && (
        <div className="p-5 border-t border-neutral-100 flex items-center justify-between safe-bottom bg-white dark:bg-[#181514]">
          <div>
            <span className="text-[11px] text-neutral-400 block font-semibold">Sub Total</span>
            <span className="text-xl font-extrabold text-[#FA8A34]">
              ₱ {subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <button
            onClick={onProceedCheckout}
            className="py-3 px-8 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white font-bold text-sm rounded-full shadow-md transition-all"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  )
}
