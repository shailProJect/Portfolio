'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'John Smith',
    role: 'CTO, Tech Solutions',
    testimonial:
      'Shailesh is an exceptional developer with deep technical expertise. His architectural decisions have significantly improved our system performance.',
    avatar: '👨‍💼',
  },
  {
    name: 'Sarah Johnson',
    role: 'Product Manager, Enterprise Corp',
    testimonial:
      'Working with Shailesh was a game-changer for our project. He delivers quality code on time and is always thinking about the bigger picture.',
    avatar: '👩‍💼',
  },
  {
    name: 'Mike Chen',
    role: 'Startup Founder',
    testimonial:
      'Shailesh\'s ability to turn complex requirements into elegant solutions is remarkable. Highly recommended for any project.',
    avatar: '👨‍💻',
  },
]

export function TestimonialsSection() {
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
              What People <span className="gradient-cyan-purple">Say</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Testimonials from clients and colleagues I&apos;ve worked with.
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-lg border border-cyan/10 hover:border-cyan/30 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-text-secondary mb-6 leading-relaxed italic">
                  &quot;{testimonial.testimonial}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-cyan/10">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="text-white font-bold">{testimonial.name}</p>
                    <p className="text-text-tertiary text-sm">{testimonial.role}</p>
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
