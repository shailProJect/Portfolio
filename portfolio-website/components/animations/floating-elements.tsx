'use client'

import { motion } from 'framer-motion'

interface FloatingElementProps {
  delay?: number
  size?: 'sm' | 'md' | 'lg'
  color?: 'cyan' | 'purple' | 'green'
}

const sizeMap = {
  sm: 'w-20 h-20',
  md: 'w-32 h-32',
  lg: 'w-48 h-48',
}

const colorMap = {
  cyan: 'from-cyan/20 to-cyan/5',
  purple: 'from-purple/20 to-purple/5',
  green: 'from-green/20 to-green/5',
}

export function FloatingElement({
  delay = 0,
  size = 'md',
  color = 'cyan',
}: FloatingElementProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute rounded-full blur-3xl pointer-events-none ${sizeMap[size]} bg-gradient-to-br ${colorMap[color]}`}
    />
  )
}

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <FloatingElement size="lg" color="cyan" delay={0} />
      <FloatingElement size="md" color="purple" delay={0.2} />
      <FloatingElement size="sm" color="green" delay={0.4} />
    </div>
  )
}
