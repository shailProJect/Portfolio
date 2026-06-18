'use client'

import { motion } from 'framer-motion'

export function AboutSection() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="gradient-cyan-purple">Me</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl">
              Learn more about my journey, skills, and passion for building exceptional software.
            </p>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-12">
            {/* Story */}
            <div className="space-y-6">
              <div className="glass-effect p-6 rounded-lg border border-cyan/10">
                <h3 className="text-2xl font-bold text-cyan mb-4">My Story</h3>
                <p className="text-text-secondary leading-relaxed">
                  I&apos;m a passionate software developer who loves building scalable, maintainable solutions.
                  Starting from a strong foundation in Java and backend development, I&apos;ve evolved into a full-stack engineer.
                </p>
              </div>

              <div className="glass-effect p-6 rounded-lg border border-cyan/10">
                <h3 className="text-2xl font-bold text-cyan mb-4">My Approach</h3>
                <p className="text-text-secondary leading-relaxed">
                  I believe in writing clean, well-documented code and creating intuitive user experiences.
                  Every project is an opportunity to learn something new and push my boundaries.
                </p>
              </div>
            </div>

            {/* Stats & Highlights */}
            <div className="space-y-4">
              {[
                { label: 'Years of Experience', value: '4+' },
                { label: 'Projects Completed', value: '15+' },
                { label: 'Users Impacted', value: '10K+' },
                { label: 'Technologies', value: '20+' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 10 }}
                  className="glass-effect p-4 rounded-lg border border-cyan/10 flex justify-between items-center hover:border-cyan/30 transition-all duration-300"
                >
                  <span className="text-text-secondary font-medium">{item.label}</span>
                  <span className="text-2xl font-bold text-cyan">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-6">Key Achievements</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                '✓ Architected microservices handling 10K+ daily users',
                '✓ Reduced system latency by 60% through optimization',
                '✓ Led team of 5+ developers in enterprise projects',
              ].map((achievement, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="glass-effect p-4 rounded-lg border border-green/20 text-green"
                >
                  {achievement}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
