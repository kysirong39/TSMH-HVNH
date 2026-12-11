import { useEffect, useState } from 'react';
import { ArrowUp, FileText, Presentation } from 'lucide-react';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import Section1Overview from './components/Section1Overview';
import Section2Trends from './components/Section2Trends';
import Section3Vietnam from './components/Section3Vietnam';
import Section4Banking from './components/Section4Banking';
import Section5Appendix from './components/Section5Appendix';
import SlideDeckMode from './components/SlideDeckMode';
import { PRESENTATION_META, SOURCE_PDF_PATH } from './data/presentationData';

const SECTION_IDS = ['phan-1', 'phan-2', 'phan-3', 'phan-4', 'phu-luc'];

export default function App() {
  const [slideModeOpen, setSlideModeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('phan-1');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9F9] text-[#0F2423] flex flex-col">
      <Navbar
        onOpenSlideMode={() => setSlideModeOpen(true)}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <HeroSection onOpenSlideMode={() => setSlideModeOpen(true)} />
        <Section1Overview />
        <Section2Trends />
        <Section3Vietnam />
        <Section4Banking />
        <Section5Appendix />
      </main>

      {/* Clean institutional footer */}
      <footer className="bg-[#042E2D] text-[#C7DFDD] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-display text-base font-bold text-white">
              {PRESENTATION_META.title}
            </div>
            <div className="text-xs sm:text-sm text-[#99C7C4]">
              {PRESENTATION_META.subtitle} · {PRESENTATION_META.dateLocation} · Diễn giả: {PRESENTATION_META.speaker} ({PRESENTATION_META.speakerRole})
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSlideModeOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chế độ Trình chiếu</span>
            </button>
            <a
              href={SOURCE_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tải tài liệu PDF gốc</span>
            </a>
            <a
              href="#top"
              aria-label="Lên đầu trang"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#C7DFDD] hover:text-white border border-white/15 rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đầu trang</span>
            </a>
          </div>
        </div>
      </footer>

      {slideModeOpen && <SlideDeckMode onClose={() => setSlideModeOpen(false)} />}
    </div>
  );
}
