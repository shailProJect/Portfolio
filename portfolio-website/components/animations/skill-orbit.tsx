'use client'

import { motion } from 'framer-motion'

interface Skill {
  name: string
  icon: string
  color: string
}

interface SkillOrbitProps {
  skills: Skill[]
  size?: number
}

export function SkillOrbit({ skills, size = 300 }: SkillOrbitProps) {
  const angleSlice = (Math.PI * 2) / skills.length

  return (
    <div className="flex items-center justify-center py-16">
      {/* Outer Container */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="relative"
        style={{
          width: size,
          height: size,
        }}
      >
        {/* Orbital Circles */}
        {[1, 0.6, 0.3].map((scale, i) => (
          <div
            key={i}
            className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20"
            style={{
              width: size * scale,
              height: size * scale,
            }}
          />
        ))}

        {/* Center Point */}
        <div
          className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gradient-cyan-purple animate-pulse-glow"
          style={{ boxShadow: '0 0 20px rgba(0, 245, 255, 0.6)' }}
        />

        {/* Skill Nodes */}
        {skills.map((skill, index) => {
          const angle = angleSlice * index
          const x = Math.cos(angle - Math.PI / 2) * (size / 2)
          const y = Math.sin(angle - Math.PI / 2) * (size / 2)

          return (
            <motion.div
              key={skill.name}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="relative group"
              >
                {/* Skill Card */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg glass-effect flex flex-col items-center justify-center cursor-pointer hover:border-cyan/50 transition-all duration-300 group-hover:glow-cyan">
                  <div className={`text-2xl md:text-3xl`}>{skill.icon}</div>
                  <div className="text-xs font-semibold text-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1">
                    {skill.name.split(' ')[0]}
                  </div>
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-cyan/20 text-cyan text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap backdrop-blur">
                  {skill.name}
                </div>

                {/* Connection Line */}
                <div
                  className="absolute left-1/2 top-1/2 origin-left"
                  style={{
                    width: (size / 2) * 1.1,
                    height: '1px',
                    background: `linear-gradient(to right, transparent, ${skill.color}80, transparent)`,
                    transform: `translateX(-100%) rotate(${angle * (180 / Math.PI)}deg)`,
                    zIndex: -1,
                  }}
                />
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
