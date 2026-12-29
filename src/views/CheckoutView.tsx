import React, { useState } from 'react'
import { ArrowLeft, ChevronRight, MapPin, CreditCard } from 'lucide-react'
import { CartItem, PetListing, UserProfile } from '../types'

interface CheckoutViewProps {
  cartItems: CartItem[]
  checkoutPet?: PetListing | null
  user: UserProfile
  onBack: () => void
  onOrderSuccess: (summary: {
    title: string
    itemsSummary: string
    totalAmount: number
    deliveryType: 'Pick up' | 'Ship'
    paymentMethod: string
    isPetPurchase: boolean
  }) => void
  darkMode?: boolean
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  checkoutPet,
  user,
  onBack,
  onOrderSuccess,
  darkMode = false
}) => {
  const [deliveryType, setDeliveryType] = useState<'Pick up' | 'Ship'>(
    checkoutPet ? 'Pick up' : 'Ship'
  )
  const [address, setAddress] = useState(user.address)
  const [isEditingAddress, setIsEditingAddress] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('Cash On Delivery')

  const isPetMode = Boolean(checkoutPet)

  const itemsSubtotal = isPetMode
    ? checkoutPet!.price
    : cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const deliveryFee = deliveryType === 'Ship' ? (isPetMode ? 250.0 : 50.0) : 0.0
  const grandTotal = itemsSubtotal + deliveryFee

  const handleCheckout = () => {
    const title = isPetMode
      ? `Pet Purchase: ${checkoutPet!.name}`
      : `Order #PH-${Math.floor(1000 + Math.random() * 9000)}`

    const itemsSummary = isPetMode
      ? `${checkoutPet!.name} (${checkoutPet!.breed}) from ${checkoutPet!.sellerName}`
      : cartItems.map((i) => `${i.product.name} (${i.quantity}x)`).join(', ')

    onOrderSuccess({
      title,
      itemsSummary,
      totalAmount: grandTotal,
      deliveryType,
      paymentMethod,
      isPetPurchase: isPetMode
    })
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
          <h2 className="font-extrabold text-base tracking-tight">
            {isPetMode ? 'Pet Checkout' : 'Checkout'}
          </h2>
          <div className="w-8" />
        </div>

        <div className="p-5 space-y-5">
          {/* Delivery Type */}
          <div>
            <h3 className="text-xs font-extrabold mb-2.5">Delivery Type</h3>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setDeliveryType('Pick up')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                  deliveryType === 'Pick up'
                    ? 'bg-[#FA8A34] text-white border-[#FA8A34] shadow-xs'
                    : darkMode
                    ? 'bg-[#25201E] text-neutral-300 border-neutral-700'
                    : 'bg-white text-neutral-600 border-neutral-200'
                }`}
              >
                Pick up
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType('Ship')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                  deliveryType === 'Ship'
                    ? 'bg-[#FA8A34] text-white border-[#FA8A34] shadow-xs'
                    : darkMode
                    ? 'bg-[#25201E] text-neutral-300 border-neutral-700'
                    : 'bg-white text-neutral-600 border-neutral-200'
                }`}
              >
                {isPetMode ? 'Pet Courier' : 'Ship'}
              </button>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-xs font-extrabold">
                {deliveryType === 'Pick up' && isPetMode ? 'Seller Pickup Location' : 'Delivery To'}
              </h3>
              {!(deliveryType === 'Pick up' && isPetMode) && (
                <button
                  onClick={() => setIsEditingAddress(!isEditingAddress)}
                  className="text-xs font-bold text-[#FA8A34] hover:underline"
                >
                  {isEditingAddress ? 'Done' : 'Edit Address'}
                </button>
              )}
            </div>

            {isEditingAddress ? (
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                className={`w-full text-xs p-3 border rounded-xl font-medium focus:outline-none focus:ring-1 focus:ring-[#FA8A34] ${
                  darkMode ? 'bg-[#25201E] border-neutral-700 text-white' : 'bg-white border-neutral-200'
                }`}
              />
            ) : (
              <div className={`p-3 rounded-xl border flex items-center space-x-2.5 ${
                darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200'
              }`}>
                <MapPin size={16} className="text-[#FA8A34] shrink-0" />
                <p className="text-xs font-medium leading-snug">
                  {deliveryType === 'Pick up' && isPetMode ? checkoutPet!.sellerAddress : address}
                </p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xs font-extrabold mb-1.5">Contact Info</h3>
            <div className={`p-3 rounded-xl border ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <h4 className="text-xs font-bold">{user.name}</h4>
              <p className="text-xs text-neutral-500 mt-0.5">{user.phone}</p>
            </div>
          </div>

          {/* Your Items List */}
          <div>
            <h3 className="text-xs font-extrabold mb-2">Your Items</h3>
            <div className="space-y-2">
              {isPetMode ? (
                <div
                  className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={checkoutPet!.image}
                      alt={checkoutPet!.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <h5 className="font-bold text-xs">{checkoutPet!.name}</h5>
                      <p className="text-[10px] text-neutral-400">
                        {checkoutPet!.breed} • {checkoutPet!.age}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#FA8A34]">
                    ₱ {checkoutPet!.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className={`p-2.5 rounded-xl border flex items-center justify-between ${
                      darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 object-contain rounded-lg bg-neutral-50 p-1"
                      />
                      <div>
                        <h5 className="font-bold text-xs truncate max-w-[170px]">{item.product.name}</h5>
                        <p className="text-[10px] text-neutral-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#FA8A34]">
                      ₱ {(item.product.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-xs font-extrabold mb-2">Payment Method</h3>
            <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
            }`}>
              <div className="flex items-center space-x-2.5 flex-1">
                <div className="w-7 h-7 rounded-full bg-orange-100 text-[#FA8A34] flex items-center justify-center">
                  <CreditCard size={15} />
                </div>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-xs font-bold bg-transparent focus:outline-none cursor-pointer w-full"
                >
                  <option value="Cash On Delivery">Cash On Delivery</option>
                  <option value="GCash Mobile Wallet">GCash Mobile Wallet</option>
                  <option value="Maya Wallet">Maya Wallet</option>
                  <option value="Debit / Credit Card">Debit / Credit Card</option>
                </select>
              </div>
              <ChevronRight size={16} className="text-neutral-400" />
            </div>
          </div>

          {/* Payment Details */}
          <div>
            <h3 className="text-xs font-extrabold mb-2">Payment Details</h3>
            <div className={`p-3.5 rounded-xl border space-y-2 text-xs ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="flex justify-between">
                <span className="text-neutral-500">Sub Total</span>
                <span className="font-bold">₱ {itemsSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Delivery Fee</span>
                <span className="font-bold">₱ {deliveryFee.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-2 flex justify-between font-extrabold">
                <span>Total Amount</span>
                <span className="text-[#FA8A34] text-sm">
                  ₱ {grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Place Order Button */}
      <div className="p-5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between safe-bottom bg-white dark:bg-[#181514]">
        <div>
          <span className="text-[11px] text-neutral-400 block font-semibold">Total</span>
          <span className="text-xl font-extrabold text-[#FA8A34]">
            ₱ {grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <button
          onClick={handleCheckout}
          disabled={!isPetMode && cartItems.length === 0}
          className="py-3 px-8 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 disabled:opacity-50 text-white font-bold text-sm rounded-full shadow-md transition-all"
        >
          Place Order
        </button>
      </div>
    </div>
  )
}
