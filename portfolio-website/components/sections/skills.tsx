'use client'

import { motion } from 'framer-motion'
import { SkillOrbit } from '@/components/animations/skill-orbit'

const skillCategories = [
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Java', icon: '☕', color: '#00f5ff' },
      { name: 'Spring Boot', icon: '🌱', color: '#7c3aed' },
      { name: 'Microservices', icon: '🏗️', color: '#00ff88' },
      { name: 'REST APIs', icon: '🔌', color: '#00f5ff' },
      { name: 'SQL', icon: '🗄️', color: '#7c3aed' },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React', icon: '⚛️', color: '#00f5ff' },
      { name: 'Next.js', icon: '▲', color: '#7c3aed' },
      { name: 'TypeScript', icon: '📘', color: '#00ff88' },
      { name: 'Tailwind', icon: '🎯', color: '#00f5ff' },
      { name: 'Framer Motion', icon: '✨', color: '#7c3aed' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'AWS', icon: '🔶', color: '#00f5ff' },
      { name: 'Docker', icon: '🐳', color: '#7c3aed' },
      { name: 'Kubernetes', icon: '☸️', color: '#00ff88' },
      { name: 'CI/CD', icon: '🔄', color: '#00f5ff' },
      { name: 'Git', icon: '📦', color: '#7c3aed' },
    ],
  },
]

export function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="skills" className="py-24 relative">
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
              Technical <span className="gradient-cyan-purple">Skills</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across different domains.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <motion.div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="glass-effect p-8 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-4xl">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-cyan">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3 p-2 rounded hover:bg-cyan/5 transition-colors"
                    >
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="text-white font-medium">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Skill Orbit */}
          <motion.div variants={itemVariants}>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">All Skills Overview</h3>
              <p className="text-text-secondary">Hover over skills to see more details</p>
            </div>
            <div className="glass-effect p-8 rounded-lg border border-cyan/10">
              <SkillOrbit
                skills={skillCategories[0].skills}
                size={350}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
