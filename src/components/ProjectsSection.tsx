import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionWrapper';
import { GitHubIcon } from '@/src/components/SocialIcons';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 18, stiffness: 160 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / rect.width - 0.5);
    mouseY.set(y / rect.height - 0.5);
    setGlarePos({
      x: Number(((x / rect.width) * 100).toFixed(1)),
      y: Number(((y / rect.height) * 100).toFixed(1)),
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      style={{ perspective: '1100px' }}
      className='flex'
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className='card-3d group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111A2E] shadow-[0_16px_36px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-[#3B82F6]/60 hover:shadow-[0_24px_48px_rgba(0,0,0,0.55)]'
      >
        {/* Subtle mouse-tracking glare */}
        {!prefersReducedMotion && (
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
            style={{
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(59,130,246,0.12) 0%, transparent 55%)`,
            }}
          />
        )}

        {/* Preview thumbnail */}
        <div className='relative h-48 w-full overflow-hidden border-b border-[#1E293B] bg-[#0D1424]'>
          {!imgFailed ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              loading='lazy'
              decoding='async'
              onError={() => setImgFailed(true)}
              className='h-full w-full object-cover brightness-[0.72] contrast-[1.08] transition-transform duration-500 group-hover:scale-105'
            />
          ) : (
            <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D1424] via-[#111A2E] to-[#16213A]'>
              <span className='font-display text-2xl font-bold text-[#3B82F6]/50'>
                {project.title}
              </span>
            </div>
          )}
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-gradient-to-t from-[#111A2E] via-[#070B14]/35 to-transparent'
          />

          <div className='absolute top-4 left-4 right-4 flex items-center justify-between gap-2'>
            <span className='font-mono-code rounded-md border border-[#22D3EE]/30 bg-[#070B14]/80 px-2.5 py-1 text-[0.72rem] uppercase tracking-wider text-[#22D3EE] backdrop-blur-sm'>
              {project.category}
            </span>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Open ${project.title} repository on GitHub`}
                className='flex h-9 w-9 items-center justify-center rounded-full border border-[#1E293B] bg-[#070B14]/80 text-[#F5F7FA] backdrop-blur-sm transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#070B14]'
              >
                <ArrowUpRight className='h-4 w-4' aria-hidden='true' />
              </a>
            )}
          </div>
        </div>

        {/* Body */}
        <div className='relative z-10 flex flex-1 flex-col justify-between p-6'>
          <div>
            <h3 className='font-display text-xl sm:text-2xl font-bold text-[#F5F7FA]'>
              {project.title}
            </h3>
            <p className='mt-0.5 text-sm font-medium text-[#3B82F6]'>
              {project.subtitle}
            </p>
            <p className='mt-3 text-sm leading-relaxed text-[#A8B8CE]'>
              {project.description}
            </p>

            <div className='mt-4 flex flex-wrap gap-2'>
              {project.tags.map((tag) => {
                const isTagPlaceholder = tag.startsWith('Placeholder:');
                return (
                  <span
                    key={tag}
                    className={`font-mono-code rounded-full border px-2.5 py-1 text-xs ${
                      isTagPlaceholder
                        ? 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                        : 'border-[#1E293B] bg-[#0D1424] text-[#F5F7FA]'
                    }`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>

            {project.placeholderNote && (
              <div className='mt-4 flex items-start gap-2 rounded-lg border border-[#1E293B] bg-[#0D1424]/80 p-2.5 text-xs text-[#A8B8CE]'>
                <Info
                  className='mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]'
                  aria-hidden='true'
                />
                <span>{project.placeholderNote}</span>
              </div>
            )}
          </div>

          <div className='mt-6 flex flex-wrap items-center gap-3 border-t border-[#1E293B] pt-4'>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-[#070B14] transition-colors hover:bg-[#60A5FA]'
              >
                <span>Live Demo</span>
                <ExternalLink className='h-4 w-4' aria-hidden='true' />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-[#0D1424] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#3B82F6] hover:bg-[#16213A]'
              >
                <GitHubIcon className='h-4 w-4' />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className='font-mono-code inline-flex w-full items-center justify-center rounded-lg border border-dashed border-[#1E293B] bg-[#0D1424]/50 px-4 py-2.5 text-xs text-[#A8B8CE]'>
                Repository &amp; Demo Links Pending (Update in portfolio.ts)
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id='projects'
      className='border-t border-[#1E293B] py-20 sm:py-24'
    >
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <SectionHeader
          eyebrow='02 — Projects'
          title='Selected work'
          description='Projects I have built across full-stack web engineering, environmental intelligence, FinTech security, and hackathons.'
        />

        <div className='grid grid-cols-1 gap-7 md:grid-cols-2'>
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
