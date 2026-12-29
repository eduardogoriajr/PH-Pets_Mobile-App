import React, { useState } from 'react'
import { ArrowLeft, Calendar, ShoppingBag, Clock, Stethoscope } from 'lucide-react'
import { NotificationItem } from '../types'

interface NotificationsViewProps {
  notifications: NotificationItem[]
  onBack: () => void
  onSelectNotification?: (item: NotificationItem) => void
  onMarkAllRead?: () => void
  darkMode?: boolean
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onBack,
  onSelectNotification,
  onMarkAllRead,
  darkMode = false
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'transactions' | 'adoptions'>('all')

  const filtered = notifications.filter((n) => {
    if (activeTab === 'all') return true
    if (activeTab === 'transactions') return n.type === 'transaction'
    if (activeTab === 'adoptions') return n.type === 'adoption' || n.type === 'service'
    return true
  })

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-inherit z-20">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-neutral-800'} />
        </button>
        <h2 className="font-extrabold text-base tracking-tight">Notifications</h2>
        {onMarkAllRead ? (
          <button onClick={onMarkAllRead} className="text-[11px] font-bold text-[#FA8A34]">
            Read all
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      <div className="flex border-b border-neutral-100 dark:border-neutral-800 text-xs font-bold uppercase tracking-wider">
        {[
          { id: 'all', label: 'All' },
          { id: 'transactions', label: 'Transactions' },
          { id: 'adoptions', label: 'Adoptions' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'all' | 'transactions' | 'adoptions')}
            className={`flex-1 py-3 relative text-center transition-colors ${
              activeTab === tab.id
                ? 'text-[#FA8A34]'
                : darkMode
                ? 'text-neutral-400'
                : 'text-neutral-500'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FA8A34]" />
            )}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectNotification && onSelectNotification(item)}
            className={`p-4 rounded-2xl border shadow-2xs transition-all cursor-pointer ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50/70 border-neutral-200'
            } ${!item.read ? 'border-l-4 border-l-[#FA8A34]' : ''}`}
          >
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-full bg-orange-100 text-[#FA8A34] flex items-center justify-center shrink-0 mt-0.5">
                {item.type === 'transaction' ? (
                  <ShoppingBag size={17} />
                ) : item.type === 'service' ? (
                  <Stethoscope size={17} />
                ) : (
                  <Calendar size={17} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold leading-relaxed text-neutral-800 dark:text-neutral-200">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-200/50 dark:border-neutral-700 text-[11px]">
                  {item.amount ? (
                    <span className="font-extrabold text-[#FA8A34]">{item.amount}</span>
                  ) : (
                    <span className="font-bold text-[#FA8A34]">{item.title}</span>
                  )}
                  <span className="text-neutral-400 flex items-center space-x-1 font-medium">
                    <Clock size={11} />
                    <span>{item.timeAgo}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
