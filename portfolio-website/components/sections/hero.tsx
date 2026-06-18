'use client'

import { motion } from 'framer-motion'
import { HeroImage } from '@/components/animations/hero-image'
import { ChevronDown, Download } from 'lucide-react'

const words = [
  'Full Stack Developer',
  'Java Specialist',
  'Cloud Architect',
  'Problem Solver',
]

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        {/* Left Side - Text Content */}
        <motion.div className="space-y-6 order-2 md:order-1">
          <motion.div variants={itemVariants}>
            <div className="inline-block px-4 py-2 rounded-full glass-effect border border-cyan/30 mb-4">
              <span className="text-cyan text-sm font-semibold">👋 Welcome to my portfolio</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Shailesh
              <br />
              <span className="gradient-cyan-purple">Choudhary</span>
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="h-16">
            <div className="text-xl md:text-2xl text-cyan font-semibold">
              {/* Rotating words effect */}
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {words[0]}
              </motion.span>
            </div>
          </motion.div>

          <motion.p variants={itemVariants} className="text-text-secondary text-lg leading-relaxed max-w-lg">
            Senior Software Developer with 4+ years of experience building scalable enterprise solutions.
            Specializing in Java, Spring Boot, Microservices, and modern web technologies.
          </motion.p>

          <motion.div variants={itemVariants} className="flex gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-3 rounded-lg bg-gradient-cyan-purple text-white font-semibold hover:scale-105 transition-transform duration-300 hover:glow-cyan"
            >
              Get in Touch
            </a>
            <a
              href="/resume.pdf"
              className="px-8 py-3 rounded-lg glass-effect border border-cyan/30 text-cyan font-semibold hover:border-cyan/60 transition-all duration-300 flex items-center gap-2"
            >
              <Download size={18} />
              Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-8">
            {[
              { number: '4+', label: 'Years' },
              { number: '15+', label: 'Projects' },
              { number: '10K+', label: 'Users' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-cyan">{stat.number}</div>
                <div className="text-sm text-text-tertiary">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side - Hero Image */}
        <motion.div variants={itemVariants} className="order-1 md:order-2">
          <HeroImage />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan/60 cursor-pointer"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  )
}
