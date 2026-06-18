'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'glass-effect py-3 border-b border-cyan/20'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-cyan-purple flex items-center justify-center">
            <span className="text-white font-bold text-lg">SC</span>
          </div>
          <span className="text-white font-bold text-lg group-hover:text-cyan transition-colors">
            Shailesh
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-text-secondary hover:text-cyan transition-colors duration-300 font-medium text-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex gap-4 items-center">
          <a
            href="/resume.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-cyan-purple text-white font-medium hover:scale-105 transition-transform duration-300"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-cyan hover:text-purple transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden glass-effect border-t border-cyan/20 mt-4 animate-slide-up">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-text-secondary hover:text-cyan transition-colors duration-300 font-medium text-left"
              >
                {item.label}
              </button>
            ))}
            <a
              href="/resume.pdf"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-cyan-purple text-white font-medium hover:scale-105 transition-transform duration-300 w-fit"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
