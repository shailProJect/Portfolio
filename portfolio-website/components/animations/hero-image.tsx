'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function HeroImage() {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
    >
      {/* Rotating Border */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan via-purple to-cyan"
        style={{ padding: '2px' }}
      />

      {/* Inner Circle */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2 rounded-full bg-gradient-to-l from-purple via-cyan to-purple"
        style={{ padding: '2px' }}
      />

      {/* Image Container */}
      <div className="absolute inset-4 rounded-full overflow-hidden bg-gradient-cyan-purple flex items-center justify-center relative group">
        {/* Placeholder Image - Replace with actual image */}
        <motion.div
          animate={isHovering ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full bg-gradient-to-br from-cyan/30 to-purple/30 flex items-center justify-center"
        >
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-cyan-purple rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-4xl">SC</span>
            </div>
          </div>
        </motion.div>

        {/* Glow Overlay */}
        <motion.div
          animate={isHovering ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-full bg-radial-gradient from-cyan/30 via-transparent to-transparent"
        />
      </div>

      {/* Outer Glow */}
      <motion.div
        animate={isHovering ? { scale: 1.15 } : { scale: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
        style={{
          boxShadow: '0 0 60px rgba(0, 245, 255, 0.4), 0 0 120px rgba(124, 58, 237, 0.2)',
        }}
      />

      {/* Floating Particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            rotate: 360,
            x: Math.cos((i * 2 * Math.PI) / 3) * 100,
            y: Math.sin((i * 2 * Math.PI) / 3) * 100,
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute w-2 h-2 rounded-full bg-cyan"
          style={{
            left: '50%',
            top: '50%',
            marginLeft: '-4px',
            marginTop: '-4px',
          }}
        />
      ))}
    </motion.div>
  )
}
