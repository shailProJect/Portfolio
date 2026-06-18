'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface ArchitectureNode {
  label: string
  icon: string
  color: string
}

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[]
}

export function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="w-full py-12"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 overflow-x-auto pb-6">
        {nodes.map((node, index) => (
          <motion.div key={node.label} variants={itemVariants} className="flex-shrink-0">
            <div className="flex items-center gap-4">
              {/* Node */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-cyan-purple opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
                <div className="relative px-6 py-4 rounded-lg glass-effect flex flex-col items-center gap-3 min-w-max hover:border-cyan/50 transition-all duration-300">
                  <div className="text-3xl">{node.icon}</div>
                  <span className="text-sm font-semibold text-center text-white">
                    {node.label}
                  </span>
                </div>
              </motion.div>

              {/* Arrow */}
              {index < nodes.length - 1 && (
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="hidden md:flex text-cyan/50"
                >
                  <ArrowRight size={24} />
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Indicator */}
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-center mt-4 text-cyan/60 text-sm"
      >
        Scalable Architecture Flow
      </motion.div>
    </motion.div>
  )
}
