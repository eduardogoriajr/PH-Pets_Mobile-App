import React from 'react'
import { Wifi, Battery } from 'lucide-react'

interface StatusBarProps {
  darkMode?: boolean
  bgTransparent?: boolean
}

export const StatusBar: React.FC<StatusBarProps> = ({ darkMode = false, bgTransparent = false }) => {
  return (
    <div
      className={`w-full flex items-center justify-between px-6 pt-3 pb-2 text-xs font-semibold select-none z-50 ${
        bgTransparent
          ? ''
          : darkMode
          ? 'bg-[#181514] text-white'
          : 'bg-[#FDD9B5] text-[#222222]'
      }`}
    >
      <span className="tracking-tight text-[13px] font-bold">11:07</span>
      <div className="flex items-center space-x-1.5">
        {/* Signal Bars */}
        <div className="flex items-end space-x-0.5 h-3">
          <div className={`w-0.5 h-1.5 rounded-full ${darkMode ? 'bg-white' : 'bg-[#222222]'}`} />
          <div className={`w-0.5 h-2 rounded-full ${darkMode ? 'bg-white' : 'bg-[#222222]'}`} />
          <div className={`w-0.5 h-2.5 rounded-full ${darkMode ? 'bg-white' : 'bg-[#222222]'}`} />
          <div className={`w-0.5 h-3 rounded-full ${darkMode ? 'bg-white' : 'bg-[#222222]'}`} />
        </div>
        <Wifi size={13} strokeWidth={2.5} />
        <Battery size={15} strokeWidth={2.2} className="rotate-90 ml-0.5" />
      </div>
    </div>
  )
}
