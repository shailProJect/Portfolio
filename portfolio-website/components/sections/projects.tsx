'use client'

import { motion } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Apnaadmi.in',
    description: 'Enterprise platform for connecting professionals with opportunities. Built with microservices architecture.',
    tech: ['Java', 'Spring Boot', 'React', 'AWS', 'PostgreSQL'],
    link: '#',
    github: '#',
    color: 'from-cyan',
  },
  {
    title: 'SLM Platform',
    description: 'Supply chain management system handling 10K+ daily transactions with real-time updates.',
    tech: ['Spring Boot', 'Next.js', 'Kubernetes', 'AWS RDS'],
    link: '#',
    github: '#',
    color: 'from-purple',
  },
  {
    title: 'TOC Generator',
    description: 'Intelligent document analyzer that generates table of contents using advanced NLP algorithms.',
    tech: ['Java', 'Python', 'ML', 'REST API'],
    link: '#',
    github: '#',
    color: 'from-green',
  },
  {
    title: 'Auto Session Scheduling',
    description: 'Smart scheduling system that optimizes resource allocation using intelligent algorithms.',
    tech: ['Java', 'React', 'PostgreSQL', 'Docker'],
    link: '#',
    github: '#',
    color: 'from-pink',
  },
]

export function ProjectsSection() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-24 relative">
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
              Featured <span className="gradient-cyan-purple">Projects</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Showcase of my most impactful projects and technical achievements.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group glass-effect rounded-lg border border-cyan/10 overflow-hidden hover:border-cyan/50 transition-all duration-300"
              >
                {/* Project Header */}
                <div className={`h-32 bg-gradient-to-br ${project.color}/20 to-transparent relative overflow-hidden`}>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${project.color}/30 blur-xl`}
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary leading-relaxed">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan/10 text-cyan border border-cyan/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-6">
                    <a
                      href={project.link}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-cyan-purple text-white font-semibold hover:scale-105 transition-transform duration-300"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                    <a
                      href={project.github}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg glass-effect border border-cyan/30 text-cyan hover:border-cyan/60 transition-all duration-300"
                    >
                      <Code2 size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Projects Button */}
          <motion.div variants={itemVariants} className="text-center pt-8">
            <a
              href="#"
              className="inline-block px-8 py-3 rounded-lg glass-effect border border-cyan/30 text-cyan font-semibold hover:border-cyan/60 hover:text-white transition-all duration-300"
            >
              View All Projects → 
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
