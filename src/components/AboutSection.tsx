import { useState } from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionWrapper';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id='about'
      className='border-t border-[#1E293B] py-20 sm:py-24'
    >
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <SectionHeader
          eyebrow='01 — About'
          title='A little about me'
          description='Who I am, what I study, and the engineering areas I focus on.'
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className='grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] lg:gap-14 items-start'
        >
          <div className='about-card mx-auto w-full max-w-[280px] rounded-xl border border-[#1E293B] bg-[#111A2E] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]'>
            <div className='mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-4 border-[#070B14] bg-gradient-to-br from-[#3B82F6] to-[#16213A] shadow-[0_0_0_1px_#1E293B,0_10px_28px_rgba(59,130,246,0.2)]'>
              {!imgError ? (
                <img
                  src='/avatar.jpg'
                  alt='Aashish Chippa'
                  width={112}
                  height={112}
                  loading='lazy'
                  decoding='async'
                  onError={() => setImgError(true)}
                  className='h-full w-full object-cover'
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#F5F7FA]'>
                  AC
                </div>
              )}
            </div>
            <h3 className='font-display text-lg font-semibold text-[#F5F7FA]'>
              Aashish Chippa
            </h3>
            <p className='mt-1 text-sm text-[#A8B8CE]'>{ABOUT_DATA.role}</p>
            <div className='mt-4 flex flex-wrap justify-center gap-2'>
              <span className='font-mono-code rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-3 py-1 text-xs text-[#22C55E]'>
                {ABOUT_DATA.statusBadge}
              </span>
            </div>
          </div>

          <div>
            <div className='space-y-4 text-base leading-relaxed text-[#A8B8CE]'>
              {ABOUT_DATA.paragraphs.map((text, idx) => (
                <p key={idx} className='max-w-2xl'>
                  {text}
                </p>
              ))}
            </div>

            <div className='mt-6'>
              <div className='font-mono-code mb-3 text-xs uppercase tracking-wider text-[#A8B8CE]'>
                Core Areas of Interest
              </div>
              <div className='flex flex-wrap gap-2'>
                {ABOUT_DATA.interests.map((interest) => (
                  <span
                    key={interest}
                    className='rounded-lg border border-[#1E293B] bg-[#111A2E] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#16213A]'
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className='mt-8 border-t border-[#1E293B]'>
              {ABOUT_DATA.facts.map((fact) => (
                <div
                  key={fact.label}
                  className='grid grid-cols-1 gap-1.5 border-b border-[#1E293B] py-4 transition-all duration-200 hover:rounded-md hover:bg-[#111A2E]/80 hover:px-3 sm:grid-cols-[150px_1fr] sm:gap-5'
                >
                  <div className='font-mono-code text-sm font-medium text-[#F5F7FA]'>
                    {fact.label}
                  </div>
                  <div className='text-sm sm:text-[0.95rem] text-[#A8B8CE]'>
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
