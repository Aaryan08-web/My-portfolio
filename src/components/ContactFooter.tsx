import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_INFO } from '@/src/data/portfolio';
import {
  EmailIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '@/src/components/SocialIcons';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setShowBackToTop(window.scrollY > 480);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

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

  const currentYear = new Date().getFullYear();

  return (
    <>
      <section
        id='contact'
        className='relative overflow-hidden border-t border-[#1E293B] py-24 sm:py-28 text-center'
      >
        <div
          aria-hidden='true'
          className='bg-bleed absolute bottom-[-0.14em] left-1/2 z-0 -translate-x-1/2'
        >
          AASHISH
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className='relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8'
        >
          <div className='font-mono-code mb-3 text-sm font-medium text-[#3B82F6]'>
            06 — Contact
          </div>
          <h2 className='font-display mx-auto max-w-2xl text-3xl sm:text-4xl font-semibold leading-tight text-[#F5F7FA]'>
            Want to connect or collaborate?
          </h2>
          <p className='mt-3.5 text-base text-[#A8B8CE]'>
            Reach out directly at{' '}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className='border-b border-[#22D3EE]/40 text-[#22D3EE] transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9]'
            >
              {CONTACT_INFO.email}
            </a>
          </p>

          <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className='btn-glow btn-glow-primary px-6 py-3 text-sm sm:text-[0.95rem]'
            >
              <Mail className='h-4 w-4' aria-hidden='true' />
              <span>Email Me</span>
            </a>

            <button
              type='button'
              onClick={handleCopyEmail}
              className='btn-glow px-6 py-3 text-sm sm:text-[0.95rem]'
              aria-live='polite'
            >
              {copied ? (
                <>
                  <Check className='h-4 w-4 text-[#22C55E]' aria-hidden='true' />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className='h-4 w-4 text-[#3B82F6]' aria-hidden='true' />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div
            className='mt-8 flex items-center justify-center gap-4'
            aria-label='Contact social links'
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
          </div>
        </motion.div>
      </section>

      <footer className='relative z-10 border-t border-[#1E293B] pt-7 pb-28 text-sm text-[#A8B8CE]'>
        <div className='mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-3 px-5 sm:px-8'>
          <span>&copy; {currentYear} Aashish Chippa. All rights reserved.</span>
          <span>
            Built by{' '}
            <span className='font-mono-code text-[#F5F7FA]'>
              Aashish Chippa
            </span>
          </span>
        </div>
      </footer>

      <button
        type='button'
        onClick={scrollToTop}
        aria-label='Back to top'
        className={`fixed right-4 bottom-20 sm:right-6 sm:bottom-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#1E293B] bg-[#111A2E] text-[#F5F7FA] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:text-[#3B82F6] ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <ArrowUp className='h-4 w-4' aria-hidden='true' />
      </button>
    </>
  );
}
