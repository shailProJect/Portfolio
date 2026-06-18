'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDark(prefersDark)
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-40 p-3 rounded-full glass-effect hover:border-cyan/50 transition-all duration-300 hover:glow-cyan"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun size={20} className="text-cyan" />
      ) : (
        <Moon size={20} className="text-purple" />
      )}
    </button>
  )
}
