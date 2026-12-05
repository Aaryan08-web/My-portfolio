import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionWrapper';

const categoryIcons: Record<string, React.ElementType> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Cloud,
};

export function SkillsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHoveringNode, setIsHoveringNode] = useState(false);
  const [radius, setRadius] = useState(168);
  const prefersReducedMotion = useReducedMotion();

  const rotationRef = useRef(0);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndexRef = useRef(selectedIndex);
  selectedIndexRef.current = selectedIndex;

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 480) setRadius(112);
      else if (window.innerWidth < 980) setRadius(136);
      else setRadius(168);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const orbitSpeed = 14; // deg/sec

    const updatePositions = () => {
      const total = SKILL_CATEGORIES.length;
      nodeRefs.current.forEach((node, index) => {
        if (!node) return;
        const angle =
          ((index / total) * 360 + rotationRef.current) % 360;
        const radian = (angle * Math.PI) / 180;
        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);
        const isActive = index === selectedIndexRef.current;
        const zIndex = isActive ? 30 : Math.round(10 + 10 * Math.sin(radian));
        const opacity = isActive
          ? 1
          : Math.max(0.7, Math.min(1, 0.7 + 0.3 * ((1 + Math.sin(radian)) / 2)));

        node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        node.style.zIndex = String(zIndex);
        node.style.opacity = opacity.toFixed(2);
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      if (autoRotate && !isHoveringNode && !prefersReducedMotion) {
        rotationRef.current = (rotationRef.current + orbitSpeed * dt) % 360;
      }
      updatePositions();
      rafId = requestAnimationFrame(tick);
    };

    updatePositions();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, isHoveringNode, prefersReducedMotion, radius]);

  const handleSelectCategory = (index: number) => {
    setSelectedIndex(index);
    const total = SKILL_CATEGORIES.length;
    const targetAngle = (index / total) * 360;
    rotationRef.current = (270 - targetAngle + 360) % 360;
  };

  const activeCategory: SkillCategory = SKILL_CATEGORIES[selectedIndex];
  const ActiveIcon = categoryIcons[activeCategory.id] ?? Code2;

  return (
    <section
      id='skills'
      className='border-t border-[#1E293B] py-20 sm:py-24'
    >
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <SectionHeader
          eyebrow='03 — Skills & Stack'
          title='Technologies I work with'
          description='Explore the interactive orbital stack or browse each technology category below.'
        />

        {/* Interactive Orbital Explorer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className='grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_1fr]'
        >
          {/* Left: Orbital Arena */}
          <div
            className='relative flex h-[340px] sm:h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#1E293B]/60 bg-[#0D1424]/40'
            aria-label='Interactive technology categories orbit'
          >
            <div
              aria-hidden='true'
              className='pointer-events-none absolute rounded-full border border-white/5'
              style={{
                width: `${radius * 2 + 64}px`,
                height: `${radius * 2 + 64}px`,
              }}
            />
            <div
              aria-hidden='true'
              className='pointer-events-none absolute rounded-full border border-dashed border-white/15 shadow-[0_0_40px_rgba(59,130,246,0.08)]'
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
              }}
            />
            <div
              aria-hidden='true'
              className='pointer-events-none absolute rounded-full border border-white/10'
              style={{
                width: `${Math.round(radius * 1.15)}px`,
                height: `${Math.round(radius * 1.15)}px`,
              }}
            />

            {/* Central Core */}
            <button
              type='button'
              onClick={() => setAutoRotate((prev) => !prev)}
              title={
                autoRotate ? 'Pause orbit rotation' : 'Resume orbit rotation'
              }
              aria-label={
                autoRotate ? 'Pause orbit rotation' : 'Resume orbit rotation'
              }
              className='orbital-core relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] shadow-[0_0_32px_rgba(59,130,246,0.55)] transition-transform duration-300 hover:scale-105'
            >
              <span className='h-6 w-6 rounded-full bg-white/95 shadow-[0_0_12px_rgba(255,255,255,0.8)]' />
            </button>

            {/* Orbiting Nodes */}
            <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
              {SKILL_CATEGORIES.map((cat, idx) => {
                const Icon = categoryIcons[cat.id] ?? Code2;
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    type='button'
                    onMouseEnter={() => {
                      setIsHoveringNode(true);
                      setSelectedIndex(idx);
                    }}
                    onMouseLeave={() => setIsHoveringNode(false)}
                    onFocus={() => setSelectedIndex(idx)}
                    onClick={() => handleSelectCategory(idx)}
                    aria-label={`${cat.title} skills category`}
                    aria-pressed={isActive}
                    className='orbital-node pointer-events-auto absolute flex flex-col items-center justify-center select-none'
                  >
                    <span
                      className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-white bg-white text-[#070B14] shadow-[0_0_24px_rgba(59,130,246,0.5)]'
                          : 'border-white/25 bg-[#0D1424] text-[#F5F7FA] hover:border-[#3B82F6]'
                      }`}
                    >
                      <Icon className='h-5 w-5' aria-hidden='true' />
                    </span>
                    <span
                      className={`mt-2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-display text-[0.7rem] font-semibold uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#F5F7FA]'
                          : 'border-[#1E293B] bg-[#070B14]/90 text-[#A8B8CE]'
                      }`}
                    >
                      {cat.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Category Inspector */}
          <div
            aria-live='polite'
            className='flex flex-col gap-5 rounded-2xl border border-[#1E293B] bg-[#111A2E]/90 p-6 sm:p-8 shadow-xl transition-colors duration-300 hover:border-[#3B82F6]/45'
          >
            <div className='flex items-center justify-between border-b border-[#1E293B] pb-4'>
              <span className='font-mono-code rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]'>
                {activeCategory.badge}
              </span>
              <span className='font-mono-code inline-flex items-center gap-2 text-xs text-[#22C55E]'>
                <span
                  className='h-1.5 w-1.5 rounded-full bg-[#22C55E]'
                  aria-hidden='true'
                />
                {activeCategory.skills.length} Technologies
              </span>
            </div>

            <div className='flex items-center gap-3.5'>
              <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#16213A] text-[#22D3EE]'>
                <ActiveIcon className='h-5 w-5' aria-hidden='true' />
              </div>
              <div>
                <h3 className='font-display text-2xl font-bold text-[#F5F7FA]'>
                  {activeCategory.title}
                </h3>
                <p className='font-mono-code text-xs text-[#22D3EE]'>
                  {activeCategory.subtitle}
                </p>
              </div>
            </div>

            <p className='text-sm sm:text-[0.95rem] leading-relaxed text-[#A8B8CE]'>
              {activeCategory.description}
            </p>

            <div className='border-t border-[#1E293B] pt-4'>
              <div className='font-mono-code mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-[#F5F7FA]'>
                <Wrench className='h-3.5 w-3.5 text-[#22D3EE]' aria-hidden='true' />
                <span>Technologies</span>
              </div>
              <div className='flex flex-wrap gap-2.5'>
                {activeCategory.skills.map((skill) => (
                  <span
                    key={skill}
                    className='orbital-tool-badge font-mono-code inline-flex items-center rounded-lg border border-[#1E293B] bg-[#0D1424] px-3.5 py-2 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#16213A]'
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Categorized Technology Cards Grid */}
        <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const isSelected = idx === selectedIndex;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleSelectCategory(idx)}
                className={`cursor-pointer rounded-xl border p-6 transition-all duration-200 ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#16213A]/90 shadow-[0_12px_28px_rgba(59,130,246,0.12)]'
                    : 'border-[#1E293B] bg-[#111A2E] hover:-translate-y-0.5 hover:border-[#3B82F6]/50'
                }`}
              >
                <div className='mb-4 flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <span className='flex h-10 w-10 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#0D1424] text-[#3B82F6]'>
                      <Icon className='h-5 w-5' aria-hidden='true' />
                    </span>
                    <h3 className='font-display text-lg font-semibold text-[#F5F7FA]'>
                      {category.title}
                    </h3>
                  </div>
                  <span className='font-mono-code text-xs text-[#A8B8CE]'>
                    {category.skills.length}
                  </span>
                </div>

                <div className='flex flex-wrap gap-2'>
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className='font-mono-code rounded-md border border-[#1E293B] bg-[#0D1424] px-2.5 py-1 text-xs font-medium text-[#F5F7FA]'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
