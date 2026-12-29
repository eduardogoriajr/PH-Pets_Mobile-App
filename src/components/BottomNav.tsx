import React from 'react'
import { Home, CalendarClock, MessageCircle, ShoppingBag, User } from 'lucide-react'
import { TabType } from '../types'

interface BottomNavProps {
  currentTab: TabType
  onSelectTab: (tab: TabType) => void
  cartCount: number
  unreadMessagesCount: number
  darkMode?: boolean
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
  cartCount,
  unreadMessagesCount,
  darkMode = false
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'appointment' as TabType, label: 'Appointment', icon: CalendarClock },
    { id: 'message' as TabType, label: 'Message', icon: MessageCircle, badge: unreadMessagesCount },
    { id: 'bag' as TabType, label: 'Bag', icon: ShoppingBag, badge: cartCount },
    { id: 'account' as TabType, label: 'Account', icon: User }
  ]

  return (
    <nav
      className={`w-full border-t flex items-center justify-around py-2.5 px-2 safe-bottom z-40 transition-colors shadow-lg ${
        darkMode
          ? 'bg-[#201C1A] border-[#38322E] text-neutral-400'
          : 'bg-white border-[#F3E5D8] text-[#8C7A6B]'
      }`}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = currentTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center justify-center flex-1 py-1 relative transition-transform active:scale-95 ${
              isActive
                ? 'text-[#FA8A34] font-bold'
                : darkMode
                ? 'text-neutral-400 hover:text-white'
                : 'text-[#8C7A6B] hover:text-[#FA8A34]'
            }`}
          >
            <div className="relative">
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.8}
                className={isActive ? 'stroke-[#FA8A34]' : ''}
              />
              {Boolean(tab.badge && tab.badge > 0) && (
                <span className="absolute -top-1.5 -right-2.5 bg-[#FA8A34] text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center border-2 border-white">
                  {tab.badge}
                </span>
              )}
            </div>
            <span className={`text-[11px] mt-1 tracking-tight ${isActive ? 'font-bold text-[#FA8A34]' : 'font-medium'}`}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
