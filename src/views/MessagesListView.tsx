import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { ChatThread, ChatMessage } from '../types'

interface MessagesListViewProps {
  threads: ChatThread[]
  messages: ChatMessage[]
  onSelectThread: (thread: ChatThread) => void
  darkMode?: boolean
}

export const MessagesListView: React.FC<MessagesListViewProps> = ({
  threads,
  messages,
  onSelectThread,
  darkMode = false
}) => {
  const [search, setSearch] = useState('')

  const enrichedThreads = threads.map((t) => {
    const threadMsgs = messages.filter((m) => m.threadId === t.id)
    const last = threadMsgs[threadMsgs.length - 1]
    return {
      ...t,
      lastMessage: last?.imageAttachment
        ? '📷 Sent an image'
        : last?.text || t.subtitle,
      time: last?.time || 'Now'
    }
  })

  const filteredThreads = enrichedThreads.filter(
    (t) =>
      t.participantName.toLowerCase().includes(search.toLowerCase()) ||
      t.lastMessage.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-2xl font-extrabold font-brand tracking-tight">Messages</h1>
      </div>

      <div className="px-5 py-2">
        <div className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl border ${
          darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-neutral-50 border-neutral-200'
        }`}>
          <Search size={16} className="text-neutral-400" />
          <input
            type="text"
            placeholder="Search Message"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs bg-transparent focus:outline-none font-medium placeholder-neutral-400"
          />
        </div>
      </div>

      <div className="px-3 pt-3 space-y-1">
        {filteredThreads.map((thread) => (
          <div
            key={thread.id}
            onClick={() => onSelectThread(thread)}
            className={`flex items-center space-x-3.5 p-3 rounded-2xl cursor-pointer transition-all active:scale-[0.99] ${
              darkMode ? 'hover:bg-[#25201E]' : 'hover:bg-neutral-50'
            }`}
          >
            <div className="relative">
              <img
                src={thread.participantAvatar}
                alt={thread.participantName}
                className="w-13 h-13 rounded-full object-cover border-2 border-white shadow-xs"
              />
              {thread.unreadCount > 0 && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm truncate">{thread.participantName}</h3>
                <span className="text-[10px] text-neutral-400 font-semibold">{thread.time}</span>
              </div>
              <p className="text-[11px] text-[#FA8A34] font-semibold truncate">{thread.subtitle}</p>
              <p className="text-xs text-neutral-500 truncate mt-0.5 dark:text-neutral-400">
                {thread.lastMessage}
              </p>
            </div>

            {thread.unreadCount > 0 && (
              <div className="w-5 h-5 rounded-full bg-[#FA8A34] text-white text-[10px] font-bold flex items-center justify-center shrink-0 shadow-xs">
                {thread.unreadCount}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
