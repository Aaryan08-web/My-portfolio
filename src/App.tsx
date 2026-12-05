import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { KineticBackground } from '@/src/components/KineticBackground';
import { CustomCursor } from '@/src/components/CustomCursor';
import { Navbar } from '@/src/components/Navbar';
import { HeroSection } from '@/src/components/HeroSection';
import { AboutSection } from '@/src/components/AboutSection';
import { ProjectsSection } from '@/src/components/ProjectsSection';
import { SkillsSection } from '@/src/components/SkillsSection';
import { EducationSection } from '@/src/components/EducationSection';
import { AchievementsSection } from '@/src/components/AchievementsSection';
import { ContactFooter } from '@/src/components/ContactFooter';
import { FloatingDock } from '@/src/components/FloatingDock';
import { NAV_ITEMS } from '@/src/data/portfolio';
import { scrollToSection } from '@/src/utils/scroll';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion='user'>
      <div className='relative min-h-screen bg-[#070B14] text-[#F5F7FA]'>
        <KineticBackground />
        <CustomCursor />

        <div className='relative z-10'>
          <a
            href='#main'
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('main');
              document.getElementById('main')?.focus({ preventScroll: true });
            }}
            className='fixed top-[-60px] left-4 z-50 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-[#070B14] transition-all focus:top-3'
          >
            Skip to content
          </a>

          <Navbar activeSection={activeSection} />

          <main id='main' tabIndex={-1} className='outline-none'>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <EducationSection />
            <AchievementsSection />
            <ContactFooter />
          </main>
        </div>

        <FloatingDock activeSection={activeSection} />
      </div>
    </MotionConfig>
  );
}

export default App;
