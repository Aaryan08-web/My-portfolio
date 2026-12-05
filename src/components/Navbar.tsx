import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/src/data/portfolio';
import { scrollToSection } from '@/src/utils/scroll';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 820) setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header className='sticky top-0 z-30 border-b border-[#1E293B] bg-[#070B14]/85 backdrop-blur-md'>
      <div className='mx-auto max-w-[1140px] px-5 sm:px-8'>
        <nav
          aria-label='Primary Navigation'
          className='flex items-center justify-between py-4'
        >
          <a
            href='#home'
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className='font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F5F7FA] transition-colors hover:text-[#3B82F6]'
          >
            Aashish Chippa
          </a>

          <ul className='hidden md:flex items-center gap-7 lg:gap-9 list-none m-0 p-0'>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-block py-1.5 text-[0.94rem] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F5F7FA]'
                        : 'text-[#A8B8CE] hover:text-[#F5F7FA]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId='nav-active-underline'
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className='absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#3B82F6]'
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className='flex items-center gap-3'>
            <a
              href='#contact'
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('contact');
              }}
              className='btn-glow btn-glow-primary px-4 py-2 text-sm'
            >
              <span>Contact</span>
            </a>

            <button
              type='button'
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls='mobile-navigation'
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className='inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#1E293B] bg-[#111A2E] text-[#F5F7FA] transition-colors hover:border-[#3B82F6]'
            >
              {mobileOpen ? (
                <X className='h-5 w-5' aria-hidden='true' />
              ) : (
                <Menu className='h-5 w-5' aria-hidden='true' />
              )}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id='mobile-navigation'
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className='overflow-hidden border-t border-[#1E293B] bg-[#070B14]/98 md:hidden'
          >
            <div className='mx-auto max-w-[1140px] px-5 py-3'>
              <ul className='flex flex-col list-none m-0 p-0'>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li
                      key={item.id}
                      className='border-b border-[#1E293B]/70 last:border-b-0'
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.id);
                        }}
                        className={`block py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-[#3B82F6]'
                            : 'text-[#A8B8CE] hover:text-[#F5F7FA]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
                <li className='pt-2'>
                  <a
                    href='#contact'
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('contact');
                    }}
                    className='block py-2 text-base font-medium text-[#22D3EE]'
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
