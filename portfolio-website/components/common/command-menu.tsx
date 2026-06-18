'use client'

import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const commands = [
  { id: 'about', label: 'About Me', description: 'Learn about my background' },
  { id: 'skills', label: 'Skills', description: 'View my technical skills' },
  { id: 'experience', label: 'Experience', description: 'Check my work experience' },
  { id: 'projects', label: 'Projects', description: 'See my projects' },
  { id: 'contact', label: 'Contact', description: 'Get in touch' },
  { id: 'resume', label: 'Download Resume', description: 'Download my resume' },
]

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const filtered = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(search.toLowerCase()) ||
      cmd.description.toLowerCase().includes(search.toLowerCase())
  )

  const handleCommand = (id: string) => {
    if (id === 'resume') {
      window.open('/resume.pdf', '_blank')
    } else {
      const element = document.getElementById(id)
      element?.scrollIntoView({ behavior: 'smooth' })
    }
    setOpen(false)
    setSearch('')
  }

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* Command Dialog */}
      <div className="relative w-full max-w-md glass-effect rounded-lg shadow-2xl border border-cyan/30 animate-slide-up">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-cyan/10">
          <Search size={18} className="text-cyan/60" />
          <input
            autoFocus
            placeholder="Search commands..."
            className="flex-1 bg-transparent outline-none text-white placeholder:text-text-tertiary"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => setOpen(false)}
            className="text-cyan/60 hover:text-cyan transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                onClick={() => handleCommand(cmd.id)}
                className="w-full px-4 py-3 text-left hover:bg-cyan/10 transition-colors border-b border-cyan/5 last:border-b-0"
              >
                <div className="text-white font-medium">{cmd.label}</div>
                <div className="text-text-tertiary text-sm">{cmd.description}</div>
              </button>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-text-tertiary">
              No commands found
            </div>
          )}
        </div>

        {/* Keyboard Hint */}
        <div className="px-4 py-2 text-xs text-text-tertiary border-t border-cyan/10 flex items-center justify-between">
          <span>Press ESC to close</span>
          <span className="text-cyan/60">v1.0</span>
        </div>
      </div>
    </div>
  )
}
