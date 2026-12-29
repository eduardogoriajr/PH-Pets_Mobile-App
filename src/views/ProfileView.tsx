import React, { useState } from 'react'
import {
  ArrowLeft,
  Moon,
  Sun,
  ChevronRight,
  FileText,
  AlertCircle,
  Info,
  LogOut,
  HeartHandshake,
  ShoppingBag,
  BookOpen,
  RotateCcw,
  ShieldCheck,
  X
} from 'lucide-react'
import { UserProfile, UserRole } from '../types'

interface ProfileViewProps {
  user: UserProfile
  onBack: () => void
  onEditProfile: () => void
  onSwitchRole: (role: UserRole) => void
  onOpenTransactions: () => void
  onOpenSellerVerification: () => void
  onOpenCreateListing: (type: 'adoption' | 'sale') => void
  onOpenPetCareHub: () => void
  onReportIssue: (subject: string, details: string) => void
  onToggleDarkMode: () => void
  onResetDemoData: () => void
  onLogout: () => void
  darkMode?: boolean
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onBack,
  onEditProfile,
  onSwitchRole,
  onOpenTransactions,
  onOpenSellerVerification,
  onOpenCreateListing,
  onOpenPetCareHub,
  onReportIssue,
  onToggleDarkMode,
  onResetDemoData,
  onLogout,
  darkMode = false
}) => {
  const [showIssueModal, setShowIssueModal] = useState(false)
  const [showAboutModal, setShowAboutModal] = useState(false)
  const [issueSubject, setIssueSubject] = useState('Listing Verification Question')
  const [issueDetails, setIssueDetails] = useState('')

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!issueDetails.trim()) return
    onReportIssue(issueSubject, issueDetails.trim())
    setIssueDetails('')
    setShowIssueModal(false)
  }

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto pb-6 relative ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div className={`px-4 pt-3 pb-6 rounded-b-3xl ${darkMode ? 'bg-[#25201E]' : 'bg-[#FDD9B5]'}`}>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="p-1.5 -ml-1 rounded-full hover:bg-black/5 active:scale-95 transition-transform"
          >
            <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-[#3D1E0B]'} />
          </button>
          <h1 className="font-extrabold text-base tracking-tight text-[#3D1E0B] dark:text-white">Profile</h1>
          <div className="w-8" />
        </div>

        {/* User Card */}
        <div className="bg-[#FA8A34] rounded-2xl p-4 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3.5 min-w-0">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-13 h-13 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center space-x-1">
                <h2 className="font-extrabold text-sm leading-tight truncate">{user.name}</h2>
                {user.isVerifiedSeller && <ShieldCheck size={14} className="text-white shrink-0" />}
              </div>
              <p className="text-[11px] text-white/85 mt-0.5 truncate">{user.email}</p>
            </div>
          </div>

          <button
            onClick={onEditProfile}
            className="text-xs font-bold underline hover:opacity-90 active:scale-95 shrink-0 ml-2"
          >
            Edit Profile
          </button>
        </div>

        {/* Multi-User Profile Role Switcher */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {(['Buyer', 'Adopter', 'Seller'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => onSwitchRole(r)}
              className={`py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                user.role === r
                  ? 'bg-[#3D1E0B] text-white shadow-xs'
                  : 'bg-white/60 text-[#3D1E0B] hover:bg-white'
              }`}
            >
              {r} Mode
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-2.5">
        <button
          onClick={onOpenTransactions}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <FileText size={18} className="text-[#FA8A34]" />
            <span>See Transactions</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={onOpenSellerVerification}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <ShoppingBag size={18} className="text-[#FA8A34]" />
            <span>I want to sell Pet Product/Service</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={() => onOpenCreateListing('adoption')}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <HeartHandshake size={18} className="text-[#FA8A34]" />
            <span>I want to post for Adoptions</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={onOpenPetCareHub}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <BookOpen size={18} className="text-[#FA8A34]" />
            <span>Pet Care Knowledge Hub</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <div
          onClick={onToggleDarkMode}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between font-bold text-xs cursor-pointer transition-all ${
            darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-neutral-600" />}
            <span>Change to Dark Mode</span>
          </div>
          <div className={`w-11 h-6 rounded-full flex items-center p-1 transition-colors ${darkMode ? 'bg-[#FA8A34] justify-end' : 'bg-neutral-300 justify-start'}`}>
            <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
          </div>
        </div>

        <button
          onClick={() => setShowIssueModal(true)}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <AlertCircle size={18} className="text-neutral-500" />
            <span>Report an Issue</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={() => setShowAboutModal(true)}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <Info size={18} className="text-neutral-500" />
            <span>About PH Pets</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={onResetDemoData}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-[#2C2624]' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-neutral-100'
          }`}
        >
          <div className="flex items-center space-x-3">
            <RotateCcw size={18} className="text-neutral-500" />
            <span>Reset App Data</span>
          </div>
          <ChevronRight size={16} className="text-neutral-400" />
        </button>

        <button
          onClick={onLogout}
          className={`w-full p-4 rounded-2xl border flex items-center justify-between text-left font-bold text-xs text-red-500 transition-all active:scale-[0.99] ${
            darkMode ? 'bg-[#25201E] border-neutral-700 hover:bg-red-950/20' : 'bg-neutral-50/70 border-neutral-200/80 hover:bg-red-50'
          }`}
        >
          <div className="flex items-center space-x-3">
            <LogOut size={18} className="text-red-500" />
            <span>Logout</span>
          </div>
          <ChevronRight size={16} className="text-red-400" />
        </button>
      </div>

      {/* Report Issue Modal */}
      {showIssueModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5">
          <div className={`w-full max-w-sm rounded-3xl p-5 shadow-xl ${darkMode ? 'bg-[#25201E] text-white' : 'bg-white text-[#222222]'}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-sm">Report an Issue</h3>
              <button onClick={() => setShowIssueModal(false)} className="p-1 text-neutral-400">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleIssueSubmit} className="space-y-3 text-xs">
              <select
                value={issueSubject}
                onChange={(e) => setIssueSubject(e.target.value)}
                className={`w-full p-2.5 rounded-xl border font-semibold ${
                  darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
                }`}
              >
                <option>Listing Verification Question</option>
                <option>Suspected Scam / Safety Report</option>
                <option>Order or Delivery Concern</option>
                <option>App Feedback</option>
              </select>
              <textarea
                rows={3}
                placeholder="Describe the issue..."
                value={issueDetails}
                onChange={(e) => setIssueDetails(e.target.value)}
                required
                className={`w-full p-3 rounded-xl border font-medium ${
                  darkMode ? 'bg-[#181514] border-neutral-700 text-white' : 'bg-neutral-50 border-neutral-200'
                }`}
              />
              <button type="submit" className="w-full py-2.5 bg-[#FA8A34] text-white font-bold rounded-full">
                Submit Ticket
              </button>
            </form>
          </div>
        </div>
      )}

      {/* About PH Pets Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5">
          <div className={`w-full max-w-sm rounded-3xl p-5 shadow-xl space-y-3 ${darkMode ? 'bg-[#25201E] text-white' : 'bg-white text-[#222222]'}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-[#FA8A34]">About PH PETS</h3>
              <button onClick={() => setShowAboutModal(false)} className="p-1 text-neutral-400">
                <X size={18} />
              </button>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-300 leading-relaxed">
              PH PETS is an all-in-one platform for Filipino pet lovers to safely buy, sell, and adopt pets, shop for pet essentials, book verified veterinary &amp; grooming services, and read responsible pet-care guides.
            </p>
            <div className={`p-3 rounded-2xl text-xs space-y-1 ${darkMode ? 'bg-[#181514]' : 'bg-orange-50'}`}>
              <p className="font-extrabold text-[#FA8A34]">PH PETS — Prototype v1.0</p>
              <p>All-in-One Pet Marketplace, Adoption, E-Commerce &amp; Services Hub.</p>
            </div>
            <button
              onClick={() => setShowAboutModal(false)}
              className="w-full py-2.5 bg-[#FA8A34] text-white font-bold text-xs rounded-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
