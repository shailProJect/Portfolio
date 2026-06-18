'use client'

import { Code2, Briefcase, Share2, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Code2, href: 'https://github.com', label: 'GitHub' },
    { icon: Briefcase, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Share2, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: 'mailto:hello@shailesh.dev', label: 'Email' },
  ]

  return (
    <footer className="bg-gradient-to-b from-transparent to-purple/5 border-t border-cyan/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-8">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg glass-effect text-cyan hover:text-purple hover:border-purple/50 transition-all duration-300 group"
              aria-label={label}
            >
              <Icon size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent mb-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-text-tertiary text-sm">
            © {currentYear} Shailesh Choudhary. All rights reserved.
          </p>
          <p className="text-text-tertiary text-xs mt-2">
            Crafted with <span className="text-pink">♥</span> using Next.js, React, and Tailwind CSS
          </p>
        </div>

        {/* Design Credit */}
        <div className="text-center mt-6 text-text-tertiary text-xs">
          <p>
            Premium portfolio design inspired by cyberpunk + Apple Vision Pro aesthetics
          </p>
        </div>
      </div>
    </footer>
  )
}
