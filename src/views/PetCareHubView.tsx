import React, { useState } from 'react'
import { ArrowLeft, BookOpen, Clock, User } from 'lucide-react'
import { BlogPost } from '../types'

interface PetCareHubViewProps {
  blogs: BlogPost[]
  initialBlog?: BlogPost
  onBack: () => void
  darkMode?: boolean
}

export const PetCareHubView: React.FC<PetCareHubViewProps> = ({
  blogs,
  initialBlog,
  onBack,
  darkMode = false
}) => {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(initialBlog || null)

  if (selectedBlog) {
    return (
      <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-white text-[#222222]'}`}>
        <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-inherit z-20">
          <button
            onClick={() => setSelectedBlog(null)}
            className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <ArrowLeft size={22} />
          </button>
          <h2 className="font-extrabold text-sm tracking-tight">Pet Care Article</h2>
          <div className="w-8" />
        </div>

        <div className="p-5 space-y-4">
          <img
            src={selectedBlog.image}
            alt={selectedBlog.title}
            className="w-full h-44 object-cover rounded-2xl shadow-xs"
          />

          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-100 text-[#FA8A34]">
              {selectedBlog.tag}
            </span>
            <h1 className="text-xl font-extrabold font-brand mt-2.5 leading-snug">
              {selectedBlog.title}
            </h1>
            <div className="flex items-center space-x-3 text-[11px] text-neutral-400 mt-2">
              <span className="flex items-center space-x-1">
                <User size={12} />
                <span>{selectedBlog.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Clock size={12} />
                <span>{selectedBlog.readTime}</span>
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-neutral-100 dark:border-neutral-800 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
            {selectedBlog.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex-1 flex flex-col overflow-y-auto ${darkMode ? 'bg-[#181514] text-white' : 'bg-[#FAFAFA] text-[#222222]'}`}>
      <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-inherit z-20">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="flex items-center space-x-1.5">
          <BookOpen size={17} className="text-[#FA8A34]" />
          <h2 className="font-extrabold text-base tracking-tight">Pet Care Knowledge Hub</h2>
        </div>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() => setSelectedBlog(blog)}
            className={`rounded-2xl overflow-hidden border shadow-xs cursor-pointer transition-all hover:shadow-md ${
              darkMode ? 'bg-[#25201E] border-neutral-700' : 'bg-white border-neutral-200'
            }`}
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-36 object-cover"
            />
            <div className="p-4">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#FA8A34]">
                <span>{blog.tag}</span>
                <span className="text-neutral-400">{blog.readTime}</span>
              </div>
              <h3 className="font-extrabold text-sm mt-1">{blog.title}</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                {blog.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
