import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionWrapper';

export function EducationSection() {
  return (
    <section
      id='education'
      className='border-t border-[#1E293B] py-20 sm:py-24'
    >
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <SectionHeader
          eyebrow='04 — Education'
          title='Education'
          description='Academic background and foundational computer science coursework.'
        />

        <div className='relative pl-8 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-[#1E293B]'>
          {EDUCATION_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className='group relative pb-11 pl-6 last:pb-0 transition-all duration-200 hover:pl-7'
            >
              {/* Timeline dot */}
              <span
                aria-hidden='true'
                className='absolute top-1.5 -left-8 h-3 w-3 rounded-full border-2 border-[#3B82F6] bg-[#070B14] transition-transform duration-200 group-hover:scale-125 group-hover:shadow-[0_0_0_4px_rgba(59,130,246,0.18)]'
              />

              <div className='flex flex-wrap items-center gap-2.5'>
                <span className='font-mono-code text-sm font-medium text-[#3B82F6]'>
                  {item.period}
                </span>
                {item.isPlaceholder && (
                  <span className='font-mono-code rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[0.7rem] text-amber-200'>
                    Editable Placeholder
                  </span>
                )}
              </div>

              <h3 className='mt-1.5 flex items-center gap-2 font-display text-lg sm:text-xl font-semibold text-[#F5F7FA]'>
                <GraduationCap
                  className='h-5 w-5 shrink-0 text-[#22D3EE]'
                  aria-hidden='true'
                />
                <span>{item.degree}</span>
              </h3>

              <div className='mt-1 text-sm font-medium text-[#A8B8CE]'>
                {item.institution}
              </div>

              <p className='mt-3 max-w-xl text-sm leading-relaxed text-[#A8B8CE]'>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
