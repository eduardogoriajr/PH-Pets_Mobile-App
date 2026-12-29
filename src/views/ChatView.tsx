import React, { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Send, Camera, FileText } from 'lucide-react'
import { PetListing, ChatMessage, ChatThread } from '../types'

interface ChatViewProps {
  thread: ChatThread
  pet?: PetListing
  onBack: () => void
  onSendApplication?: (pet: PetListing) => void
  messages: ChatMessage[]
  onSendMessage: (text: string, imageAttachment?: string) => void
  darkMode?: boolean
}

export const ChatView: React.FC<ChatViewProps> = ({
  thread,
  pet,
  onBack,
  onSendApplication,
  messages,
  onSendMessage,
  darkMode = false
}) => {
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return
    onSendMessage(inputText.trim())
    setInputText('')
  }

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSendMessage(inputText.trim() || `Shared photo: ${file.name}`, reader.result)
        setInputText('')
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  return (
    <div className={`flex-1 flex flex-col justify-between overflow-hidden ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#F9F9F9] text-[#222222]'}`}>
      {/* Header */}
      <div className={`px-4 py-3 flex items-center space-x-3 border-b sticky top-0 z-20 ${
        darkMode ? 'bg-[#25201E] border-neutral-800' : 'bg-[#FDD9B5] border-[#F0D5BE]'
      }`}>
        <button
          onClick={onBack}
          className="p-1.5 -ml-1 rounded-full hover:bg-black/5 active:scale-95 transition-transform"
        >
          <ArrowLeft size={22} className={darkMode ? 'text-white' : 'text-[#3D1E0B]'} />
        </button>

        <img
          src={thread.participantAvatar}
          alt={thread.participantName}
          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
        />

        <div className="flex-1 min-w-0">
          <h2 className="font-extrabold text-sm tracking-tight text-[#3D1E0B] dark:text-white truncate">
            {thread.participantName}
          </h2>
          <p className="text-[11px] text-[#FA8A34] font-semibold flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>Online • Verified Caregiver</span>
          </p>
        </div>

        {pet && pet.type === 'adoption' && onSendApplication && (
          <button
            onClick={() => onSendApplication(pet)}
            className="px-3 py-1.5 bg-[#FA8A34] hover:bg-[#E77520] active:scale-95 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center space-x-1 shrink-0"
          >
            <FileText size={13} />
            <span>Apply</span>
          </button>
        )}
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-center">
          <span className="text-[11px] font-semibold text-neutral-400 bg-black/5 dark:bg-white/10 px-3 py-1 rounded-full">
            March 14, 2025
          </span>
        </div>

        {pet && (
          <div className="p-3 bg-white dark:bg-[#25201E] rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-xs flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={pet.image}
                alt={pet.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <h4 className="font-extrabold text-xs">{pet.name}</h4>
                <p className="text-[11px] text-neutral-400">{pet.breed}</p>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#FA8A34]">
              {pet.price === 0 ? 'Free' : `₱${pet.price.toLocaleString('en-US')}`}
            </span>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[78%] px-4 py-3 rounded-2xl text-xs font-medium shadow-xs leading-relaxed ${
                msg.isMe
                  ? 'bg-[#FA8A34] text-white rounded-tr-xs'
                  : darkMode
                  ? 'bg-[#292320] text-neutral-100 rounded-tl-xs'
                  : 'bg-neutral-200/80 text-neutral-800 rounded-tl-xs'
              }`}
            >
              {msg.imageAttachment && (
                <img
                  src={msg.imageAttachment}
                  alt="Attachment"
                  className="w-44 h-36 object-cover rounded-xl mb-2 border border-white/20"
                />
              )}
              <p>{msg.text}</p>
              <span
                className={`text-[9px] block text-right mt-1 font-semibold ${
                  msg.isMe ? 'text-white/80' : 'text-neutral-400'
                }`}
              >
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar with Real File Attachment */}
      <form
        onSubmit={handleSend}
        className={`p-3 border-t flex items-center space-x-2 safe-bottom ${
          darkMode ? 'bg-[#201C1A] border-neutral-800' : 'bg-white border-neutral-200'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImagePick}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Attach image"
          className="p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 transition-colors"
        >
          <Camera size={18} />
        </button>

        <div className="flex-1 relative flex items-center">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className={`w-full py-2.5 pl-4 pr-11 text-xs rounded-full border transition-all focus:outline-none focus:ring-2 focus:ring-[#FA8A34] ${
              darkMode
                ? 'bg-[#28221F] border-neutral-700 text-white placeholder-neutral-500'
                : 'bg-neutral-50 border-neutral-200 text-neutral-800 placeholder-neutral-400'
            }`}
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="absolute right-2 p-1.5 bg-[#FA8A34] text-white rounded-full disabled:opacity-40 transition-all hover:bg-[#E77520] active:scale-90"
          >
            <Send size={14} />
          </button>
        </div>
      </form>
    </div>
  )
}
