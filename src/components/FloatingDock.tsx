import {
  Award,
  Code2,
  FolderGit2,
  Github,
  HomeIcon,
  Mail,
  User,
} from 'lucide-react';
import { Dock, DockIcon, DockItem, DockLabel } from '@/components/ui/dock';
import { CONTACT_INFO } from '@/src/data/portfolio';
import { scrollToSection } from '@/src/utils/scroll';

interface FloatingDockProps {
  activeSection: string;
}

export function FloatingDock({ activeSection }: FloatingDockProps) {
  const dockItems = [
    {
      id: 'home',
      title: 'Home',
      icon: HomeIcon,
      onAction: () => scrollToSection('home'),
    },
    {
      id: 'about',
      title: 'About',
      icon: User,
      onAction: () => scrollToSection('about'),
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: FolderGit2,
      onAction: () => scrollToSection('projects'),
    },
    {
      id: 'skills',
      title: 'Skills',
      icon: Code2,
      onAction: () => scrollToSection('skills'),
    },
    {
      id: 'achievements',
      title: 'Achievements',
      icon: Award,
      onAction: () => scrollToSection('achievements'),
    },
    {
      id: 'github',
      title: 'GitHub',
      icon: Github,
      onAction: () =>
        window.open(CONTACT_INFO.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'contact',
      title: 'Email',
      icon: Mail,
      onAction: () => scrollToSection('contact'),
    },
  ];

  return (
    <div
      className='pointer-events-none fixed bottom-3 sm:bottom-4 left-1/2 z-40 max-w-[calc(100vw-1rem)] -translate-x-1/2'
      aria-label='Quick access dock'
    >
      <div className='pointer-events-auto'>
        <Dock
          className='items-end pb-2.5 sm:pb-3'
          panelHeight={58}
          magnification={68}
          distance={125}
          ariaLabel='Quick navigation dock'
        >
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <DockItem
                key={item.id}
                ariaLabel={item.title}
                isActive={isActive}
                onClick={item.onAction}
                className={`aspect-square rounded-full border transition-colors ${
                  isActive
                    ? 'border-[#3B82F6] bg-[#16213A] text-[#3B82F6] shadow-[0_0_16px_rgba(59,130,246,0.28)]'
                    : 'border-[#1E293B] bg-[#111A2E] text-[#A8B8CE] hover:border-[#3B82F6]/60 hover:text-[#F5F7FA]'
                }`}
              >
                <DockLabel>{item.title}</DockLabel>
                <DockIcon>
                  <Icon className='h-full w-full' aria-hidden='true' />
                </DockIcon>
              </DockItem>
            );
          })}
        </Dock>
      </div>
    </div>
  );
}
