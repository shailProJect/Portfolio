'use client'

import { motion } from 'framer-motion'
import { ArchitectureDiagram } from '@/components/animations/architecture-diagram'

const architectureNodes = [
  { label: 'Frontend', icon: '🖥️', color: '#00f5ff' },
  { label: 'API Gateway', icon: '🚪', color: '#7c3aed' },
  { label: 'Microservices', icon: '🏗️', color: '#00ff88' },
  { label: 'Database', icon: '🗄️', color: '#00f5ff' },
  { label: 'Cloud', icon: '☁️', color: '#7c3aed' },
]

const architecturePatterns = [
  {
    title: 'Microservices Architecture',
    description: 'Scalable, independent services with clear boundaries',
    icon: '🏗️',
  },
  {
    title: 'Event-Driven Design',
    description: 'Asynchronous communication for real-time updates',
    icon: '⚡',
  },
  {
    title: 'Cloud-Native Deployment',
    description: 'Containerized services with orchestration',
    icon: '☁️',
  },
  {
    title: 'Database Optimization',
    description: 'Optimized queries and proper indexing strategies',
    icon: '🚀',
  },
]

export function ArchitectureSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              System <span className="gradient-cyan-purple">Architecture</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Modern architectural patterns and design principles I use to build scalable systems.
            </p>
          </motion.div>

          {/* Architecture Flow */}
          <motion.div variants={itemVariants} className="glass-effect p-8 rounded-lg border border-cyan/10">
            <ArchitectureDiagram nodes={architectureNodes} />
          </motion.div>

          {/* Architecture Patterns */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Design Patterns & Practices</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {architecturePatterns.map((pattern) => (
                <motion.div
                  key={pattern.title}
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-6 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-all duration-300 text-center group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {pattern.icon}
                  </div>
                  <h4 className="font-bold text-white mb-2">{pattern.title}</h4>
                  <p className="text-sm text-text-secondary">{pattern.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Technical Details */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Scalability',
                points: [
                  'Horizontal scaling',
                  'Load balancing',
                  'Caching strategies',
                ],
              },
              {
                title: 'Reliability',
                points: [
                  'Fault tolerance',
                  'Circuit breakers',
                  'Retry mechanisms',
                ],
              },
              {
                title: 'Security',
                points: [
                  'Authentication',
                  'Authorization',
                  'Data encryption',
                ],
              },
            ].map((section) => (
              <motion.div
                key={section.title}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-cyan mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.points.map((point) => (
                    <li key={point} className="text-text-secondary flex items-center gap-2">
                      <span className="text-green">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
