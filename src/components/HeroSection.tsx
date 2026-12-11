import { ArrowDownRight, FileText, Presentation } from 'lucide-react';
import { AGENDA_CHAPTERS, PRESENTATION_META, SOURCE_PDF_PATH } from '../data/presentationData';

interface HeroSectionProps {
  onOpenSlideMode: () => void;
}

const KEY_HIGHLIGHTS = [
  {
    value: '$18,4T',
    label: 'Khối lượng thanh toán Stablecoin 2024',
    sub: 'Vượt Visa ($15,7T) & Mastercard ($9,8T)',
  },
  {
    value: '$16,1T',
    label: 'Dự báo Tokenization (RWA) năm 2030',
    sub: 'Tương đương 10% GDP toàn cầu (BCG)',
  },
  {
    value: '16,6M+',
    label: 'Người dùng TSMH tại Việt Nam',
    sub: 'Đứng thứ 3 toàn cầu · ~$0,3T giao dịch/năm',
  },
  {
    value: '5 năm',
    label: 'Thí điểm thị trường TSMH Việt Nam',
    sub: 'Nghị quyết 05/2025/NQ-CP (2025–2030)',
  },
];

export default function HeroSection({ onOpenSlideMode }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#042E2D] text-white">
      {/* Subtle geometric network wave SVG echoing the institutional BIDV deck visual motif */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1440" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#2DD4BF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F2BE38" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }).map((_, i) => {
          const offset = i * 18;
          return (
            <path
              key={i}
              d={`M-80 ${460 + offset * 0.4} C 280 ${220 + offset}, 580 ${640 - offset * 0.7}, 960 ${320 + offset * 0.5} C 1180 ${160 + offset * 0.6}, 1340 ${380 - offset * 0.3}, 1520 ${280 + offset}`}
              stroke="url(#waveGrad)"
              strokeWidth="1"
            />
          );
        })}
        {/* Subtle constellation nodes */}
        {[
          [940, 180],
          [1060, 260],
          [1180, 210],
          [1290, 310],
          [1120, 390],
          [1010, 440],
          [1240, 470],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3" fill="#F2BE38" fillOpacity="0.65" />
            {idx > 0 && (
              <line
                x1={[940, 1060, 1180, 1290, 1120, 1010][idx - 1]}
                y1={[180, 260, 210, 310, 390, 440][idx - 1]}
                x2={cx}
                y2={cy}
                stroke="#5EEAD4"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            )}
          </g>
        ))}
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
        {/* Clean editorial metadata line (Zero-Pill discipline) */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#99C7C4] tracking-wide">
          <span className="font-semibold text-[#F2BE38]">BIDV</span>
          <span aria-hidden="true">·</span>
          <span>{PRESENTATION_META.subtitle}</span>
          <span aria-hidden="true">·</span>
          <span>{PRESENTATION_META.dateLocation}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{PRESENTATION_META.totalPages} trang nội dung đầy đủ</span>
        </div>

        {/* Main 2-column executive split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Headline, Speaker, Primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.15] tracking-tight text-white">
                Chia sẻ về chủ đề{' '}
                <span className="text-[#F2BE38]">Blockchain &amp; Tài sản mã hóa</span> và tiềm năng ứng dụng cho các Ngân hàng Việt Nam
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#C7DFDD] leading-relaxed max-w-2xl">
                Bản trình bày tương tác tổng hợp toàn bộ nền tảng công nghệ chuỗi khối, dữ liệu tăng trưởng Stablecoin &amp; Tokenization toàn cầu, khung pháp lý Nghị quyết 05/2025/NQ-CP và lộ trình ứng dụng thận trọng cho ngân hàng thương mại Việt Nam.
              </p>

              {/* Speaker attribution */}
              <div className="mt-7 pt-6 border-t border-white/15">
                <p className="text-xs text-[#99C7C4]">Diễn giả trình bày</p>
                <p className="mt-1 text-base font-semibold text-white">
                  {PRESENTATION_META.speaker}
                </p>
                <p className="text-sm text-[#B8D4D2]">{PRESENTATION_META.speakerRole}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenSlideMode}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#042E2D] focus-visible:ring-[#F2BE38]"
              >
                <Presentation className="w-4 h-4" aria-hidden="true" />
                <span>Mở chế độ Trình chiếu Slide</span>
              </button>
              <a
                href="#phan-1"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Khám phá nội dung</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SOURCE_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#B8D4D2] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Xem PDF gốc</span>
              </a>
            </div>
          </div>

          {/* Right column: 4-Chapter Agenda Navigation Panel (Page 2) */}
          <div className="lg:col-span-5 bg-white/[0.06] border border-white/15 rounded-xl p-6 flex flex-col justify-between">
            <div className="flex items-baseline justify-between pb-4 border-b border-white/12">
              <h2 className="font-display text-base font-semibold text-white">
                Nội dung chuyên đề (4 phần chính)
              </h2>
              <span className="text-xs text-[#99C7C4]">Chọn phần để đi tới</span>
            </div>

            <div className="mt-4 divide-y divide-white/10">
              {AGENDA_CHAPTERS.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className="group py-3.5 first:pt-1 last:pb-1 flex items-start gap-4 hover:translate-x-1 transition-transform"
                >
                  <span className="font-mono text-lg font-semibold text-[#F2BE38] tabular-nums shrink-0 leading-snug">
                    {chapter.num}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm sm:text-base font-semibold text-white group-hover:text-[#F2BE38] transition-colors">
                        {chapter.title}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#B2CECC] leading-relaxed">
                      {chapter.summary}
                    </p>
                    <span className="mt-1 inline-block text-[11px] font-mono text-[#7FB5B1]">
                      {chapter.slides}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width 4-column Executive KPI Strip below the split */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_HIGHLIGHTS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#F2BE38] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white">{stat.label}</div>
              <div className="text-xs text-[#9DC5C2] leading-relaxed">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
