'use client'

import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

const achievements = [
  {
    icon: '🏆',
    title: 'Best Developer',
    subtitle: '2023 - Tech Excellence Award',
    description: 'Recognized for outstanding contributions to enterprise solutions',
  },
  {
    icon: '📚',
    title: '15+ Projects',
    subtitle: 'Production Systems',
    description: 'Successfully delivered and maintained multiple large-scale applications',
  },
  {
    icon: '👥',
    title: '10K+ Users',
    subtitle: 'Impacted Lives',
    description: 'Applications used by thousands of professionals worldwide',
  },
  {
    icon: '⚡',
    title: '60% Improvement',
    subtitle: 'Performance',
    description: 'Optimized systems resulting in significant performance gains',
  },
  {
    icon: '🎓',
    title: 'Continuous Learner',
    subtitle: '20+ Technologies',
    description: 'Always learning and staying updated with latest tech trends',
  },
  {
    icon: '🌟',
    title: 'Leadership',
    subtitle: 'Team Mentor',
    description: 'Mentored and guided junior developers in their career growth',
  },
]

export function AchievementsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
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
              <span className="gradient-cyan-purple">Achievements</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Recognition and milestones throughout my professional journey.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.title}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-effect p-6 rounded-lg border border-cyan/10 hover:border-cyan/50 transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {achievement.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-cyan mb-1">{achievement.title}</h3>
                <p className="text-sm text-text-secondary mb-3">{achievement.subtitle}</p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {achievement.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-4 pt-4 border-t border-cyan/10">
                  <div className="flex items-center gap-2 text-cyan text-xs font-semibold">
                    <Award size={12} />
                    Milestone
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
