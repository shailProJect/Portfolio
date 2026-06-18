'use client'

import { AnimatedBackground } from '@/components/animations/animated-background'
import { FloatingElements } from '@/components/animations/floating-elements'
import { Header } from '@/components/common/header'
import { Footer } from '@/components/common/footer'
import { ScrollProgress } from '@/components/common/scroll-progress'
import { CursorGlow } from '@/components/common/cursor-glow'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { WhatsAppButton } from '@/components/common/whatsapp-button'
import { CommandMenu } from '@/components/common/command-menu'
import { HeroSection } from '@/components/sections/hero'
import { AboutSection } from '@/components/sections/about'
import { SkillsSection } from '@/components/sections/skills'
import { ExperienceSection } from '@/components/sections/experience'
import { ProjectsSection } from '@/components/sections/projects'
import { ArchitectureSection } from '@/components/sections/architecture'
import { AchievementsSection } from '@/components/sections/achievements'
import { TestimonialsSection } from '@/components/sections/testimonials'
import { ContactSection } from '@/components/sections/contact'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg-primary text-white overflow-hidden">
      {/* Background Animations */}
      <AnimatedBackground />
      <FloatingElements />
      <CursorGlow />

      {/* UI Elements */}
      <ScrollProgress />
      <Header />
      <ThemeToggle />
      <WhatsAppButton />
      <CommandMenu />

      {/* Main Content */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ArchitectureSection />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
