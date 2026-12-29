import React, { useState } from 'react'
import { ArrowLeft, ShoppingBag, HeartHandshake, Stethoscope, PawPrint } from 'lucide-react'
import { TransactionRecord } from '../types'

interface TransactionsViewProps {
  transactions: TransactionRecord[]
  onBack: () => void
  darkMode?: boolean
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onBack,
  darkMode = false
}) => {
  const [filterType, setFilterType] = useState<string>('All')

  const filtered = transactions.filter((t) => filterType === 'All' || t.type === filterType)

  const iconForType = (type: TransactionRecord['type']) => {
    switch (type) {
      case 'Product Order':
        return <ShoppingBag size={17} />
      case 'Pet Purchase':
        return <PawPrint size={17} />
      case 'Adoption':
        return <HeartHandshake size={17} />
      case 'Service Booking':
        return <Stethoscope size={17} />
    }
  }

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-inherit z-20">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft size={22} />
        </button>
        <h2 className="font-extrabold text-base tracking-tight">Transactions</h2>
        <div className="w-8" />
      </div>

      <div className="px-4 py-3 flex space-x-2 overflow-x-auto scrollbar-none">
        {['All', 'Product Order', 'Pet Purchase', 'Adoption', 'Service Booking'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
              filterType === type
                ? 'bg-[#FA8A34] text-white'
                : darkMode
                ? 'bg-[#25201E] text-neutral-300 border border-neutral-700'
                : 'bg-white text-neutral-600 border border-neutral-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-neutral-400 py-14">No transactions recorded yet.</p>
        ) : (
          filtered.map((txn) => (
            <div
              key={txn.id}
              className={`p-4 rounded-2xl border shadow-2xs space-y-2 ${
                darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-orange-100 text-[#FA8A34] flex items-center justify-center shrink-0">
                    {iconForType(txn.type)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-xs">{txn.title}</h3>
                    <p className="text-[11px] text-neutral-400">{txn.date}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-green-100 text-green-700">
                  {txn.status}
                </span>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-snug">
                {txn.itemsSummary}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800 text-xs">
                <span className="text-neutral-400 font-medium">
                  {txn.paymentMethod || 'PH PETS'} {txn.deliveryType ? `• ${txn.deliveryType}` : ''}
                </span>
                <span className="font-extrabold text-[#FA8A34]">
                  {txn.totalAmount === 0
                    ? 'FREE'
                    : `₱ ${txn.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
