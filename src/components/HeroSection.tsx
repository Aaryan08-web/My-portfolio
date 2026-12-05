import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { CONTACT_INFO, HERO_DATA } from '@/src/data/portfolio';
import { scrollToSection } from '@/src/utils/scroll';
import {
  EmailIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '@/src/components/SocialIcons';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const socialLinks = [
    {
      label: 'GitHub',
      href: CONTACT_INFO.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: CONTACT_INFO.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'LeetCode',
      href: CONTACT_INFO.leetcode,
      icon: LeetCodeIcon,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${CONTACT_INFO.email}`,
      icon: EmailIcon,
      external: false,
    },
  ];

  return (
    <section
      id='home'
      className='relative flex min-h-[calc(100vh-73px)] items-center py-20 sm:py-24'
    >
      <div className='mx-auto w-full max-w-[1140px] px-5 sm:px-8'>
        <div className='mx-auto flex max-w-3xl flex-col items-center text-center'>
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className='mb-7'
          >
            <div className='group relative h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-full border-4 border-[#070B14] bg-gradient-to-br from-[#3B82F6] to-[#16213A] shadow-[0_0_0_1px_#1E293B,0_12px_32px_rgba(59,130,246,0.22)] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03]'>
              {!imgError ? (
                <img
                  src='/avatar.jpg'
                  alt='Aashish Chippa'
                  width={176}
                  height={176}
                  loading='eager'
                  decoding='async'
                  onError={() => setImgError(true)}
                  className='h-full w-full object-cover'
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center font-display text-4xl font-bold text-[#F5F7FA]'>
                  AC
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className='mb-3 inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#111A2E]/90 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#22D3EE]'
          >
            <span className='h-2 w-2 rounded-full bg-[#22C55E]' aria-hidden='true' />
            <span className='font-mono-code'>{HERO_DATA.tagline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className='font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] tracking-tight text-[#F5F7FA]'
          >
            {HERO_DATA.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className='mt-3 font-display text-lg sm:text-xl font-medium text-[#A8B8CE]'
          >
            {HERO_DATA.headlinePrefix}
            <span className='text-[#3B82F6]'>{HERO_DATA.headlineAccent}</span>
            {HERO_DATA.headlineSuffix}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className='mt-6 max-w-2xl space-y-3 text-[0.98rem] sm:text-[1.04rem] leading-relaxed text-[#A8B8CE]'
          >
            {HERO_DATA.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className='mt-8 flex flex-wrap items-center justify-center gap-4'
          >
            <button
              type='button'
              onClick={() => scrollToSection('projects')}
              className='btn-glow btn-glow-primary px-6 py-3 text-sm sm:text-[0.95rem]'
            >
              <span>View Projects</span>
              <ArrowRight className='h-4 w-4' aria-hidden='true' />
            </button>
            <button
              type='button'
              onClick={() => scrollToSection('contact')}
              className='btn-glow px-6 py-3 text-sm sm:text-[0.95rem]'
            >
              <Mail className='h-4 w-4 text-[#3B82F6]' aria-hidden='true' />
              <span>Contact Me</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className='mt-8 flex items-center justify-center gap-3.5'
            aria-label='Social links'
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className='flex h-11 w-11 items-center justify-center rounded-full border border-[#1E293B] bg-[#111A2E] text-[#A8B8CE] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#16213A] hover:text-[#3B82F6]'
                >
                  <Icon className='h-[18px] w-[18px]' />
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>

      <button
        type='button'
        onClick={() => scrollToSection('about')}
        aria-label='Scroll down to About section'
        className='absolute bottom-5 left-1/2 hidden sm:inline-flex -translate-x-1/2 items-center justify-center p-2 text-[#A8B8CE]/80 transition-colors hover:text-[#3B82F6]'
      >
        <ArrowDown className='h-5 w-5 animate-bounce' aria-hidden='true' />
      </button>
    </section>
  );
}
