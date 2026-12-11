import { useEffect, useState } from 'react';
import { Presentation } from 'lucide-react';

interface NavbarProps {
  onOpenSlideMode: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'phan-1', label: 'Tổng quan' },
  { id: 'phan-2', label: 'Xu hướng' },
  { id: 'phan-3', label: 'Việt Nam' },
  { id: 'phan-4', label: 'Ngân hàng' },
  { id: 'phu-luc', label: 'Phụ lục' },
];

export default function Navbar({ onOpenSlideMode, activeSection }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DAE4E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#042E2D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B68] rounded"
        >
          Blockchain &amp; TSMH
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A6361]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#006B68] border-[#006B68] font-semibold'
                    : 'border-transparent hover:text-[#042E2D] hover:border-[#DAE4E3]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenSlideMode}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#006B68]"
          >
            <Presentation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Trình chiếu</span>
          </button>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#D49B1A] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
