import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronDown, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionWrapper';

const achievementIcons = {
  trophy: Trophy,
  shield: ShieldCheck,
  award: Award,
};

export function AchievementsSection() {
  const [openId, setOpenId] = useState<string | null>(ACHIEVEMENTS[0].id);
  const [hoverCapable, setHoverCapable] = useState(false);

  useEffect(() => {
    setHoverCapable(
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }, []);

  const toggleCard = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id='achievements'
      className='border-t border-[#1E293B] py-20 sm:py-24'
    >
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <SectionHeader
          eyebrow='05 — Achievements'
          title='Hackathons & milestones'
          description='Verified hackathon finalist placements and national-level participation.'
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className='flex flex-col gap-4 lg:flex-row lg:items-stretch'
        >
          {ACHIEVEMENTS.map((item) => {
            const Icon = achievementIcons[item.icon];
            const isOpen = openId === item.id;

            return (
              <article
                key={item.id}
                tabIndex={0}
                role='button'
                aria-expanded={isOpen}
                onMouseEnter={() => {
                  if (hoverCapable) setOpenId(item.id);
                }}
                onFocus={() => {
                  if (hoverCapable) setOpenId(item.id);
                }}
                onClick={() => toggleCard(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(item.id);
                  } else if (e.key === 'Escape') {
                    setOpenId(null);
                  }
                }}
                className={`achieve-card relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 text-left transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#22D3EE] focus-visible:outline-offset-2 ${
                  isOpen
                    ? 'lg:flex-[1.7] border-[#22D3EE] bg-[#16213A] shadow-[0_18px_40px_rgba(34,211,238,0.12)]'
                    : 'lg:flex-1 border-[#1E293B] bg-[#111A2E] hover:border-[#3B82F6]/60'
                }`}
              >
                <div>
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/30 text-[#22D3EE] transition-all duration-300 ${
                      isOpen
                        ? 'scale-105 bg-[#22D3EE]/20'
                        : 'bg-[#22D3EE]/10'
                    }`}
                  >
                    <Icon className='h-5 w-5' aria-hidden='true' />
                  </div>

                  <div className='font-mono-code text-xs uppercase tracking-wider text-[#22D3EE]'>
                    {item.badge}
                  </div>
                  <h3 className='mt-1.5 font-display text-lg font-bold text-[#F5F7FA]'>
                    {item.title}
                  </h3>
                  <p className='mt-2.5 text-sm leading-relaxed text-[#A8B8CE]'>
                    {item.summary}
                  </p>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? 'mt-4 max-h-96 opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className='list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#F5F7FA]'>
                      {item.highlights.map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>

                    <div className='mt-4 flex flex-wrap gap-2'>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className='font-mono-code rounded-full border border-[#1E293B] bg-[#0D1424] px-2.5 py-0.5 text-xs text-[#A8B8CE]'
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className='mt-5 flex items-center gap-1.5 font-mono-code text-xs text-[#A8B8CE]'>
                  <span>{isOpen ? 'Show less' : 'Read details'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#22D3EE]' : ''
                    }`}
                    aria-hidden='true'
                  />
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
