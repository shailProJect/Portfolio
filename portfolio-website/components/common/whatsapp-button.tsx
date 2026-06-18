'use client'

import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const phoneNumber = '+919876543210'
  const message = 'Hi! I would like to discuss a potential opportunity.'

  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-24 right-8 z-40 p-4 rounded-full glass-effect hover:border-green/50 transition-all duration-300 hover:glow-green animate-pulse"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={24} className="text-green" />
    </button>
  )
}
