import { MouseEvent, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { smoothScrollToId } from '../utils/smoothScroll';

export type NavSectionId =
  | 'about'
  | 'scripts'
  | 'youtube-analysis'
  | 'writing'
  | 'contact';

interface NavbarProps {
  activeSection: NavSectionId | null;
}

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'scripts', label: 'Scripts', href: '#scripts' },
  { id: 'youtube-analysis', label: 'YouTube Analysis', href: '#youtube-analysis' },
  { id: 'writing', label: 'Writing', href: '#writing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    setMobileOpen(false);
    smoothScrollToId(event, targetId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/92 backdrop-blur-md border-b border-[#B9A7F0]/35">
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-6 lg:gap-8">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="text-[clamp(1.0625rem,1rem+0.2vw,1.1875rem)] font-semibold tracking-tight text-[#111111] whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A449E]"
        >
          Harshika Gahlot
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-[clamp(0.9375rem,0.9rem+0.15vw,1rem)] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A449E] rounded-sm ${
                  isActive
                    ? 'font-semibold text-[#111111]'
                    : 'font-medium text-[#111111]/70 hover:text-[#111111]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full transition-opacity duration-200 ${
                    isActive ? 'bg-[#B9A7F0] opacity-100' : 'bg-[#B9A7F0]/60 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-[#111111] hover:bg-[#EDE7FB] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E]"
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Subtle continuous scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#B9A7F0]"
      />

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#B9A7F0]/35 px-5 py-3"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between min-h-[44px] px-3 rounded-md text-[1.0625rem] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A449E] ${
                      isActive
                        ? 'bg-[#EDE7FB] font-semibold text-[#111111]'
                        : 'font-medium text-[#111111]/80 hover:bg-[#EDE7FB]/60 hover:text-[#111111]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-4 h-[2px] bg-[#B9A7F0] rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
