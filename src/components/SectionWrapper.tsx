import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className='mb-12 max-w-2xl'
    >
      <div className='font-mono-code mb-3 text-sm font-medium text-[#3B82F6]'>
        {eyebrow}
      </div>
      <h2 className='font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F7FA]'>
        {title}
      </h2>
      {description && (
        <p className='mt-3.5 text-base leading-relaxed text-[#A8B8CE]'>
          {description}
        </p>
      )}
    </motion.div>
  );
}
