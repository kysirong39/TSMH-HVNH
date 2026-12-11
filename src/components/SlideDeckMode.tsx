import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, X } from 'lucide-react';
import {
  AGENDA_CHAPTERS,
  BANKING_CASE_STUDIES,
  BANKING_USE_CASES,
  BLOCKCHAIN_6_TRAITS,
  BLOCKCHAIN_7_STEPS,
  BLOCKCHAIN_MODELS,
  CORE_PRODUCTS,
  DEPIN_PILLARS,
  GLOSSARY_TERMS,
  INFRASTRUCTURE_LAYERS,
  NQ05_ACTORS,
  PRESENTATION_META,
  RECOMMENDATIONS,
  VIETNAM_ADOPTION,
  VIETNAM_POLICY_MILESTONES,
} from '../data/presentationData';

interface SlideDeckModeProps {
  onClose: () => void;
}

interface SlideItem {
  id: string;
  chapter: string;
  pages: string;
  title: string;
  render: () => React.ReactNode;
}

const SLIDES: SlideItem[] = [
  {
    id: 'cover',
    chapter: 'Mở đầu',
    pages: 'Trang 1–2',
    title: PRESENTATION_META.title,
    render: () => (
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-sm text-[#F2BE38]">
            BIDV · {PRESENTATION_META.subtitle} · {PRESENTATION_META.dateLocation}
          </p>
          <p className="text-base text-[#C7DFDD]">
            Diễn giả: <strong className="text-white">{PRESENTATION_META.speaker}</strong> — {PRESENTATION_META.speakerRole}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {AGENDA_CHAPTERS.map((ch) => (
            <div key={ch.id} className="p-5 rounded-xl bg-white/[0.07] border border-white/15">
              <div className="font-mono text-sm font-bold text-[#F2BE38]">{ch.num} · {ch.slides}</div>
              <div className="mt-1 font-display text-base font-bold text-white">{ch.title}</div>
              <p className="mt-1.5 text-xs text-[#B8D4D2] leading-relaxed">{ch.summary}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'blockchain-core',
    chapter: 'Phần 01',
    pages: 'Trang 3–4',
    title: 'Blockchain là gì? Khái niệm cốt lõi & 3 thành phần cơ bản',
    render: () => (
      <div className="space-y-6">
        <p className="text-base text-[#D6E8E7] leading-relaxed">
          Blockchain là cơ sở dữ liệu phân tán hoạt động như một sổ cái số được duy trì bởi mạng lưới nút (nodes) ngang hàng. Dữ liệu ghi thành từng khối liên kết bất biến bằng mật mã học (Header: Prev Hash, Timestamp, Nonce, Merkle Root + Body: Transactions), loại bỏ trung gian tin cậy.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['1. Sổ cái phân tán', 'Mọi nút đều lưu trữ một bản sao sổ cái đồng bộ, minh bạch và chống giả mạo.'],
            ['2. Mạng ngang hàng (P2P)', 'Các nút kết nối trực tiếp, thực hiện và xác thực giao dịch không qua trung gian.'],
            ['3. Cơ chế đồng thuận', 'Các nút thống nhất tính hợp lệ của khối dữ liệu mới trước khi ghi vào chuỗi (PoW, PoS...).'],
          ].map(([t, d]) => (
            <div key={t} className="p-5 rounded-xl bg-white/[0.07] border border-white/15">
              <div className="font-display text-base font-bold text-[#F2BE38]">{t}</div>
              <p className="mt-2 text-sm text-[#C7DFDD] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'blockchain-steps-traits',
    chapter: 'Phần 01',
    pages: 'Trang 5–6',
    title: 'Quy trình 7 bước hoạt động & 6 đặc điểm nổi bật',
    render: () => (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <div className="font-mono text-xs text-[#F2BE38]">7 bước vận hành một giao dịch</div>
          {BLOCKCHAIN_7_STEPS.map((s) => (
            <div key={s.step} className="p-3 rounded-lg bg-white/[0.06] border border-white/10 text-xs sm:text-sm">
              <strong className="text-[#5EEAD4]">Bước {s.step}:</strong>{' '}
              <span className="text-white font-medium">{s.title}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2.5">
          <div className="font-mono text-xs text-[#F2BE38]">6 đặc điểm cốt lõi</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BLOCKCHAIN_6_TRAITS.map((t) => (
              <div key={t.id} className="p-3.5 rounded-lg bg-white/[0.06] border border-white/10">
                <div className="font-display text-sm font-bold text-white">{t.title}</div>
                <p className="mt-1 text-xs text-[#B8D4D2]">{t.points[0]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'blockchain-models',
    chapter: 'Phần 01',
    pages: 'Trang 7',
    title: 'Phân loại và so sánh 4 mô hình Blockchain',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BLOCKCHAIN_MODELS.map((m) => (
          <div key={m.id} className="p-5 rounded-xl bg-white/[0.07] border border-white/15 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-base font-bold text-[#F2BE38]">{m.name}</span>
              <span className="text-xs text-[#5EEAD4]">{m.subtitle}</span>
            </div>
            <p className="text-xs text-[#D6E8E7]">{m.tagline}</p>
            <div className="text-xs text-[#B8D4D2] pt-1">
              <strong>Tốc độ:</strong> {m.speedLabel} · <strong>Minh bạch:</strong> {m.transparencyLabel}
            </div>
            <div className="text-xs text-white pt-1">
              <strong className="text-[#5EEAD4]">Ngân hàng:</strong> {m.bankingUseCases}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'smart-contract-products',
    chapter: 'Phần 01',
    pages: 'Trang 8–9',
    title: 'Hợp đồng thông minh (Smart Contract) & 4 sản phẩm cơ bản',
    render: () => (
      <div className="space-y-5">
        <div className="p-4 rounded-xl bg-white/[0.08] border border-white/15 text-sm text-[#D6E8E7]">
          <strong className="text-[#F2BE38]">Smart Contract:</strong> Chương trình chạy tự động trên Blockchain (Ethereum, Solana, Hyperledger Fabric, Polkadot...) khi thỏa mãn điều kiện xác định trước (Solidity → Compiler → EVM Bytecode → EVM → Block).
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_PRODUCTS.map((p) => (
            <div key={p.num} className="p-4 rounded-xl bg-white/[0.06] border border-white/15">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-sm font-bold text-white">{p.title}</span>
                <span className="font-mono text-sm font-bold text-[#F2BE38]">{p.headlineMetric}</span>
              </div>
              <p className="mt-2 text-xs text-[#C7DFDD] leading-relaxed">{p.bullets[0]}</p>
              <p className="mt-1 text-xs text-[#B2CECC] leading-relaxed">{p.bullets[1]}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'defi-web3-depin',
    chapter: 'Phần 01',
    pages: 'Trang 10–12',
    title: 'Hệ sinh thái DeFi, DEX vs CEX, Web3 & DePIN',
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="font-display text-sm font-bold text-[#5EEAD4]">DEX vs CEX</div>
            <p className="mt-2 text-xs text-[#D6E8E7] leading-relaxed">
              <strong>DEX (Uniswap, PancakeSwap, Curve, 1inch, dYdX):</strong> P2P qua Smart Contract, Non-custodial, không KYC.<br />
              <strong>CEX (Binance, OKX, Coinbase, Bybit):</strong> Tổ chức vận hành, Custodial, thanh khoản lớn, Fiat gateway &amp; bắt buộc KYC.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="font-display text-sm font-bold text-[#F2BE38]">Tiến hóa Web 1.0 → 2.0 → 3.0</div>
            <p className="mt-2 text-xs text-[#D6E8E7] leading-relaxed">
              Web3 là thế hệ Internet lấy người dùng làm trung tâm, kiểm soát dữ liệu, danh tính và tài sản số thông qua công nghệ phi tập trung Blockchain &amp; AI.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DEPIN_PILLARS.map((dp) => (
            <div key={dp.id} className="p-4 rounded-xl bg-white/[0.06] border border-white/10">
              <div className="font-display text-xs font-bold text-[#F2BE38]">{dp.title}</div>
              <p className="mt-1.5 text-xs text-[#B8D4D2]">
                {dp.projects.map((p) => p.name.split(' (')[0]).join(', ')}
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#5EEAD4]">
          DePIN giúp cắt giảm 70–90% chi phí đầu tư hạ tầng và chia sẻ doanh thu trực tiếp tới cộng đồng.
        </p>
      </div>
    ),
  },
  {
    id: 'trends-2030',
    chapter: 'Phần 02',
    pages: 'Trang 13–14',
    title: 'Tương lai ngành Ngân hàng: Xu hướng công nghệ chủ đạo 2025–2030',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-white/[0.07] border border-white/15 space-y-3">
          <div className="font-display text-base font-bold text-[#F2BE38]">
            Agentic AI &amp; Ngân hàng &ldquo;vô hình&rdquo;
          </div>
          <p className="text-sm text-[#D6E8E7]">
            <strong>15%</strong> quyết định tài chính sẽ do AI tự chủ thực hiện vào năm 2030.
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#C7DFDD]">
            <li>• <strong>Cấp 1 (Tác vụ):</strong> Xử lý tác vụ đơn lẻ như tóm tắt email.</li>
            <li>• <strong>Cấp 2 (Quy trình):</strong> Tự động quy trình đầu cuối như phê duyệt khoản vay.</li>
            <li>• <strong>Cấp 3 (Mô hình KD):</strong> Hình thành Ngân hàng Tự chủ (Autonomous Bank).</li>
          </ul>
        </div>
        <div className="p-5 rounded-xl bg-white/[0.07] border border-white/15 space-y-3">
          <div className="font-display text-base font-bold text-[#5EEAD4]">
            3 đột phá Dịch vụ &amp; Bảo mật
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#C7DFDD]">
            <li>• <strong>Thanh toán xuyên biên giới tức thời:</strong> Stablecoin &amp; tiền lập trình 24/7.</li>
            <li>• <strong>Mã hóa Tài sản thực (RWA):</strong> Chuyển đổi BĐS, trái phiếu thành token số.</li>
            <li>• <strong>Mật mã Hậu Lượng Tử (PQC):</strong> Chống tấn công từ máy tính lượng tử.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'stablecoin-tokenization-numbers',
    chapter: 'Phần 02',
    pages: 'Trang 15–16',
    title: 'Dữ liệu bùng nổ: Stablecoin ($18,4T) & Asset Tokenization ($16,1T)',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 rounded-xl bg-white/[0.07] border border-white/15">
          <div className="font-mono text-3xl font-bold text-[#5EEAD4]">$18,4T</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Thanh toán Stablecoin 2024</div>
          <p className="mt-2 text-xs text-[#C7DFDD]">
            Chính thức vượt Visa ($15,7T) và Mastercard ($9,8T), tăng bứt phá từ mốc $3,2B năm 2018.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-white/[0.07] border border-white/15">
          <div className="font-mono text-3xl font-bold text-[#F2BE38]">$1,9T – $4T</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Dự báo Citi năm 2030</div>
          <p className="mt-2 text-xs text-[#C7DFDD]">
            Tăng 6,7 lần (kịch bản cơ sở) đến 14,2 lần (kịch bản lạc quan) so với quy mô $282B năm 2025.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-white/[0.07] border border-white/15">
          <div className="font-mono text-3xl font-bold text-[#5EEAD4]">$16,1T</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Tokenization 2030 (BCG)</div>
          <p className="mt-2 text-xs text-[#C7DFDD]">
            Chiếm 10,0% GDP toàn cầu: Home equity $3.2T, Tài sản TC khác $3.0T, Vốn cổ phần $3.9T, Trái phiếu &amp; Quỹ $1.2T, Khác $4.8T.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'global-policy-swift',
    chapter: 'Phần 02',
    pages: 'Trang 17–19',
    title: 'Định chế tài chính toàn cầu, Đạo luật GENIUS Act & SWIFT vs Stablecoin',
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="font-mono text-2xl font-bold text-[#5EEAD4]">94%</div>
            <div className="mt-1 text-xs text-[#C7DFDD]">Tổ chức đầu tư tin giá trị dài hạn của tài sản số</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="font-mono text-2xl font-bold text-[#5EEAD4]">75%</div>
            <div className="mt-1 text-xs text-[#C7DFDD]">Định chế TC có kế hoạch khám phá dịch vụ tài sản số</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="font-mono text-2xl font-bold text-[#F2BE38]">150M+</div>
            <div className="mt-1 text-xs text-[#C7DFDD]">Đơn vị chấp nhận thẻ tích hợp thanh toán Visa/Mastercard Crypto</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-white/[0.06] border border-white/10">
            <strong className="text-[#F2BE38]">Pháp lý toàn cầu 2025–2026:</strong> Mỹ (Dự trữ Bitcoin chiến lược, Đạo luật GENIUS Act 19/7/2025, Project Crypto của SEC), Hồng Kông (HKMA Stablecoin 1/8/2025), EU (MiCA), Pakistan (PCC).
          </div>
          <div className="p-4 rounded-xl bg-white/[0.06] border border-white/10">
            <strong className="text-[#5EEAD4]">SWIFT vs Stablecoin:</strong> SWIFT truyền thống qua 4 bước mất 2–5 ngày làm việc, chi phí cao; Stablecoin thanh toán P2P trực tiếp tính bằng giây/phút.
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'case-studies',
    chapter: 'Phần 02',
    pages: 'Trang 20',
    title: 'Case Study điển hình của các định chế tài chính toàn cầu',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BANKING_CASE_STUDIES.slice(0, 6).map((cs) => (
          <div key={cs.institution} className="p-4 rounded-xl bg-white/[0.07] border border-white/15">
            <div className="text-[11px] font-mono text-[#5EEAD4]">{cs.categoryLabel}</div>
            <div className="mt-1 font-display text-sm font-bold text-white">{cs.institution}</div>
            <div className="mt-1 text-xs font-mono text-[#F2BE38]">{cs.highlight}</div>
            <p className="mt-2 text-xs text-[#C7DFDD]">{cs.points[0]}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'vietnam-adoption-market',
    chapter: 'Phần 03',
    pages: 'Trang 21–23',
    title: 'Hiện trạng ứng dụng Blockchain & Quy mô thị trường TSMH Việt Nam',
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/[0.08] border border-white/15">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#5EEAD4]">&lt;13%</div>
            <div className="text-xs text-[#C7DFDD] mt-1">Dân số sở hữu TSMH (Top 3 toàn cầu)</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.08] border border-white/15">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#5EEAD4]">16.6M+</div>
            <div className="text-xs text-[#C7DFDD] mt-1">Người dùng TSMH (Thứ 3 toàn cầu)</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.08] border border-white/15">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#F2BE38]">$0.3T</div>
            <div className="text-xs text-[#C7DFDD] mt-1">Giá trị giao dịch hàng năm (Top 5)</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VIETNAM_ADOPTION.map((grp) => (
            <div key={grp.pillar} className="p-4 rounded-xl bg-white/[0.06] border border-white/10">
              <div className="font-display text-xs font-bold text-[#F2BE38]">{grp.pillar}</div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#C7DFDD]">
                {grp.items.map((it) => (
                  <li key={it.name}>
                    <strong className="text-white">{it.name}:</strong> {it.detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'vietnam-legal-nq05',
    chapter: 'Phần 03',
    pages: 'Trang 24–26',
    title: 'Khung pháp lý, Luật CNCNS 2025 & Thí điểm Nghị quyết 05/2025/NQ-CP',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2.5">
          <div className="font-mono text-xs text-[#F2BE38]">5 cột mốc chính sách &amp; hạ tầng</div>
          {VIETNAM_POLICY_MILESTONES.map((m) => (
            <div key={m.code} className="p-3 rounded-lg bg-white/[0.06] border border-white/10 text-xs">
              <strong className="text-white">{m.code}:</strong>{' '}
              <span className="text-[#C7DFDD]">{m.title}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2.5">
          <div className="font-mono text-xs text-[#5EEAD4]">
            Nghị quyết 05/2025/NQ-CP (Hiệu lực 9/9/2025 · Thí điểm 5 năm)
          </div>
          {NQ05_ACTORS.slice(0, 5).map((a) => (
            <div key={a.id} className="p-3 rounded-lg bg-white/[0.06] border border-white/10 text-xs">
              <strong className="text-[#F2BE38]">{a.name}:</strong>{' '}
              <span className="text-[#D6E8E7]">{a.connections[0]}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'banking-layers-swot',
    chapter: 'Phần 04',
    pages: 'Trang 27–29',
    title: 'Phân lớp hạ tầng 4 tầng & Ma trận Cơ hội – Thách thức NHTM',
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2.5">
          <div className="font-mono text-xs text-[#F2BE38]">Phân lớp 4 tầng &amp; Vai trò NHTM</div>
          {INFRASTRUCTURE_LAYERS.map((l) => (
            <div
              key={l.level}
              className={`p-3.5 rounded-lg border text-xs ${
                l.focus
                  ? 'bg-[#006B68]/40 border-[#5EEAD4]/50'
                  : 'bg-white/[0.06] border-white/10'
              }`}
            >
              <div className="font-bold text-white">
                {l.name} {l.focus ? '(TRỌNG ĐIỂM)' : ''}
              </div>
              <div className="mt-1 text-[#C7DFDD]">{l.bankRole}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 text-xs">
          <div className="p-4 rounded-lg bg-white/[0.06] border border-white/10">
            <strong className="text-[#5EEAD4]">Cơ hội:</strong> Phí lưu ký, On/Off-ramp, khai thác 21 triệu &ldquo;Digital Natives&rdquo;, tối ưu thanh toán xuyên biên giới.
          </div>
          <div className="p-4 rounded-lg bg-white/[0.06] border border-white/10">
            <strong className="text-[#FCA5A5]">Thách thức:</strong> Tuân thủ nghiêm ngặt KYC/AML, FATF Travel Rule; trích lập dự phòng rủi ro &amp; vốn theo Basel III.
          </div>
          <div className="p-4 rounded-lg bg-white/[0.06] border border-white/10">
            <strong className="text-[#F2BE38]">Năng lực &amp; Yêu cầu chuẩn bị:</strong> Tận dụng eKYC, Open API, tín nhiệm; nâng cấp lưu ký khóa KMS/HSM &amp; đối soát On-chain/Off-chain.
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'banking-usecases-rec',
    chapter: 'Phần 04',
    pages: 'Trang 30–31',
    title: '6 bài toán ứng dụng & Khuyến nghị hành động (Thận trọng & Từng bước)',
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {BANKING_USE_CASES.map((uc, idx) => (
            <div key={uc.id} className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10">
              <div className="font-mono text-[11px] text-[#5EEAD4]">0{idx + 1}</div>
              <div className="font-display text-xs sm:text-sm font-bold text-white mt-0.5">{uc.title}</div>
              <p className="text-[11px] text-[#B8D4D2] mt-1">{uc.summary}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {RECOMMENDATIONS.map((r) => (
            <div key={r.num} className="p-4 rounded-xl bg-white/[0.09] border border-[#F2BE38]/35">
              <div className="font-mono text-sm font-bold text-[#F2BE38]">
                {r.num}. {r.title}
              </div>
              <p className="mt-1.5 text-xs text-[#D6E8E7] leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'appendix-glossary-dapp',
    chapter: 'Phụ lục',
    pages: 'Trang 32–36',
    title: 'Thảo luận, Thuật ngữ cốt lõi & Kiến trúc dApp Hybrid',
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {GLOSSARY_TERMS.slice(0, 6).map((g) => (
            <div key={g.term} className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10">
              <div className="font-display text-xs font-bold text-[#F2BE38]">{g.term}</div>
              <p className="mt-1 text-[11px] text-[#C7DFDD] line-clamp-3">{g.definition}</p>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-xl bg-white/[0.08] border border-white/15 text-xs sm:text-sm text-[#D6E8E7]">
          <strong className="text-[#5EEAD4]">Kiến trúc dApp Hybrid (Trang 36):</strong> Kết hợp Browser + Signer/Wallet (MetaMask) → Frontend → JSON-RPC Provider (Alchemy/Infura) + Indexer (The Graph) + Centralized Backend/Storage DB + Oracles + IPFS/Swarm + L2 Rollups (Polygon, ZK/Optimistic Rollups) → Ethereum Blockchain.
        </div>
      </div>
    ),
  },
];

export default function SlideDeckMode({ onClose }: SlideDeckModeProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showOverview, setShowOverview] = useState(false);

  const total = SLIDES.length;
  const slide = SLIDES[currentIdx];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, total]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chế độ trình chiếu slide"
      className="fixed inset-0 z-50 bg-[#042E2D] text-white flex flex-col"
    >
      {/* Top bar of presenter */}
      <div className="h-14 px-4 sm:px-6 border-b border-white/15 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
          <span className="font-mono font-bold text-[#F2BE38] shrink-0">{slide.chapter}</span>
          <span aria-hidden="true" className="text-white/30">·</span>
          <span className="text-[#B8D4D2] truncate">{slide.pages}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowOverview((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mục lục ({currentIdx + 1}/{total})</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Thoát</span>
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-16 py-8 flex items-center justify-center">
        {showOverview ? (
          <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setShowOverview(false);
                }}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  idx === currentIdx
                    ? 'bg-[#006B68] border-[#F2BE38]'
                    : 'bg-white/[0.06] border-white/15 hover:bg-white/10'
                }`}
              >
                <div className="font-mono text-xs text-[#F2BE38]">
                  Slide {String(idx + 1).padStart(2, '0')} · {s.pages}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-white leading-snug">
                  {s.title}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="w-full max-w-5xl space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {slide.title}
            </h2>
            <div>{slide.render()}</div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="h-16 px-4 sm:px-6 border-t border-white/15 flex items-center justify-between gap-4 shrink-0">
        <span className="hidden sm:inline text-xs text-[#99C7C4]">
          Phím tắt: ← / → để chuyển slide · Esc để quay lại bản tương tác đầy đủ
        </span>
        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 disabled:opacity-35 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Slide trước</span>
          </button>
          <span className="font-mono text-xs text-[#F2BE38] tabular-nums">
            {String(currentIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            disabled={currentIdx === total - 1}
            onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] disabled:opacity-35 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Slide tiếp</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
