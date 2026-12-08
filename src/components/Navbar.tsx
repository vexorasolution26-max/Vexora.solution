import { useEffect, useState } from 'react';
import { Brand, Icon, focusRing } from './Icons';

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#our-work' },
  { label: 'Team', href: '#team' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
        frame = 0;
      });
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const sectionIds = navItems.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`hero-enter fixed inset-x-0 top-0 z-50 border-b transition duration-200 ${
        scrolled || menuOpen
          ? 'border-white/10 bg-[#161717]/95 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-6 px-6 lg:px-12">
        <Brand />

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative inline-flex items-center gap-1.5 py-1 text-sm font-medium transition ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                } ${focusRing}`}
              >
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#9EFF00]" />}
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className={`pressable group hidden items-center gap-2.5 text-sm font-semibold text-white sm:inline-flex ${focusRing}`}
        >
          <span className="border-b border-transparent pb-0.5 transition group-hover:border-[#9EFF00]">
            Contact Us
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9EFF00] text-[#111111] transition group-hover:bg-[#B4FF33]">
            <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden ${focusRing}`}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>

      {/* 1px Scroll Progress Line */}
      <div
        aria-hidden="true"
        style={{ width: `${progress}%` }}
        className="h-[1.5px] bg-[#9EFF00] transition-[width] duration-75 ease-out"
      />

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="grid max-h-[calc(100dvh-5rem)] gap-1 overflow-y-auto border-t border-white/10 bg-[#161717] p-6 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-12 items-center justify-between border-b border-white/10 text-base font-medium text-white ${focusRing}`}
            >
              {item.label}
              <Icon className="h-4 w-4 text-[#9EFF00]" />
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className={`mt-4 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#9EFF00] text-sm font-semibold text-[#111111] ${focusRing}`}
          >
            Contact Us
            <Icon className="h-4 w-4" />
          </a>
        </nav>
      )}
    </header>
  );
}
