'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    title: 'Senior Software Developer',
    company: 'Tech Enterprise Inc.',
    period: '2023 - Present',
    description: 'Leading backend development and architectural decisions for microservices',
    achievements: [
      'Architected microservices handling 10K+ daily users',
      'Reduced API response time by 60%',
      'Mentored team of 5 developers',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Solutions Ltd.',
    period: '2021 - 2023',
    description: 'Developed full-stack applications using Java and React',
    achievements: [
      'Built 10+ production applications',
      'Implemented real-time features using WebSockets',
      'Automated 90% of manual processes',
    ],
  },
  {
    title: 'Junior Developer',
    company: 'Startup Hub',
    period: '2019 - 2021',
    description: 'Started career with core Java and web development',
    achievements: [
      'Built REST APIs for 5+ projects',
      'Learned cloud technologies (AWS)',
      'Fixed 100+ bugs and improved code quality',
    ],
  },
]

export function ExperienceSection() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-24 relative">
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
              Work <span className="gradient-cyan-purple">Experience</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              A timeline of my professional journey and key milestones.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                variants={itemVariants}
                className="glass-effect p-8 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-all duration-300 relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-16 top-8 hidden lg:block">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-8 h-8 rounded-full bg-gradient-cyan-purple border-4 border-bg-primary"
                  />
                </div>

                {/* Timeline Line */}
                {idx < experiences.length - 1 && (
                  <div className="absolute -left-12 top-16 hidden lg:block w-0.5 h-32 bg-gradient-to-b from-cyan/50 to-purple/50" />
                )}

                {/* Content */}
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan">{exp.title}</h3>
                      <p className="text-text-secondary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm px-3 py-1 rounded-full glass-effect border border-purple/30 text-purple w-fit">
                      {exp.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary leading-relaxed">{exp.description}</p>

                  {/* Achievements */}
                  <div className="grid md:grid-cols-3 gap-3 pt-4">
                    {exp.achievements.map((achievement) => (
                      <motion.div
                        key={achievement}
                        whileHover={{ x: 5 }}
                        className="flex gap-2 text-sm text-text-secondary"
                      >
                        <CheckCircle2 size={16} className="text-green flex-shrink-0 mt-0.5" />
                        <span>{achievement}</span>
                      </motion.div>
                    ))}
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
