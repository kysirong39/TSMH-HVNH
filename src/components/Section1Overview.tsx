import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Lock,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  APPLICATION_DOMAINS,
  BLOCKCHAIN_6_TRAITS,
  BLOCKCHAIN_7_STEPS,
  BLOCKCHAIN_MODELS,
  CONSENSUS_COMPARISON,
  CORE_PRODUCTS,
  DEFI_MODULES,
  DEPIN_PILLARS,
  type BlockchainModel,
} from '../data/presentationData';

// Deterministic lightweight hash for interactive tamper-proof demonstration
function computeSimpleHash(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex =
    ((h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')).toUpperCase();
  return hex;
}

interface SimBlock {
  index: number;
  timestamp: string;
  data: string;
  nonce: number;
  originalData: string;
}

const INITIAL_BLOCKS: SimBlock[] = [
  {
    index: 1,
    timestamp: '2025-12-01 09:00:12',
    data: 'Tx1: BIDV → VCB (L/C #LC-8021: 450,000 USD)',
    nonce: 1042,
    originalData: 'Tx1: BIDV → VCB (L/C #LC-8021: 450,000 USD)',
  },
  {
    index: 2,
    timestamp: '2025-12-01 09:00:24',
    data: 'Tx2: TPBank → SBI Remit (25,000 USDC)',
    nonce: 2819,
    originalData: 'Tx2: TPBank → SBI Remit (25,000 USDC)',
  },
  {
    index: 3,
    timestamp: '2025-12-01 09:00:36',
    data: 'Tx3: TCBS Phát hành 10,000 Token Trái phiếu',
    nonce: 4107,
    originalData: 'Tx3: TCBS Phát hành 10,000 Token Trái phiếu',
  },
];

export default function Section1Overview() {
  // 1. Interactive Blockchain Tamper-Proof Simulator state
  const [blocks, setBlocks] = useState<SimBlock[]>(INITIAL_BLOCKS);
  const [minedHashes, setMinedHashes] = useState<string[]>(() => {
    const res: string[] = [];
    let prev = '0000000000000000';
    for (const b of INITIAL_BLOCKS) {
      const h = '00' + computeSimpleHash(`${b.index}|${prev}|${b.data}|${b.nonce}`).slice(0, 14);
      res.push(h);
      prev = h;
    }
    return res;
  });

  const computedChain = useMemo(() => {
    let prevHash = '0000000000000000';
    let chainBroken = false;
    return blocks.map((b, idx) => {
      const expectedPrev = prevHash;
      const currentRaw = computeSimpleHash(`${b.index}|${expectedPrev}|${b.data}|${b.nonce}`);
      const isUnmodified =
        b.data === b.originalData && !chainBroken && minedHashes[idx]?.startsWith('00');
      const currentHash = isUnmodified
        ? minedHashes[idx]
        : b.nonce >= 10000 && !chainBroken
        ? '00' + currentRaw.slice(0, 14)
        : currentRaw;
      const valid = currentHash.startsWith('00') && !chainBroken;
      if (!valid) chainBroken = true;
      prevHash = currentHash;
      return {
        ...b,
        prevHash: expectedPrev,
        hash: currentHash,
        merkleRoot: computeSimpleHash(b.data).slice(0, 10),
        valid,
      };
    });
  }, [blocks, minedHashes]);

  const handleEditBlockData = (idx: number, value: string) => {
    setBlocks((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, data: value, nonce: item.nonce % 9000 } : item))
    );
  };

  const handleRemineBlock = (idx: number) => {
    setBlocks((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, nonce: 10000 + Math.floor(Math.random() * 89999) } : item
      )
    );
  };

  const handleResetChain = () => {
    setBlocks(INITIAL_BLOCKS);
    const res: string[] = [];
    let prev = '0000000000000000';
    for (const b of INITIAL_BLOCKS) {
      const h = '00' + computeSimpleHash(`${b.index}|${prev}|${b.data}|${b.nonce}`).slice(0, 14);
      res.push(h);
      prev = h;
    }
    setMinedHashes(res);
  };

  // 2. 7-Step Blockchain Process Player state
  const [activeStep, setActiveStep] = useState(1);
  const [isPlayingSteps, setIsPlayingSteps] = useState(false);

  useEffect(() => {
    if (!isPlayingSteps) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 7 ? 1 : prev + 1));
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlayingSteps]);

  // 3. Blockchain Models Comparison state
  const [selectedModelId, setSelectedModelId] = useState<BlockchainModel['id']>('consortium');
  const selectedModel =
    BLOCKCHAIN_MODELS.find((m) => m.id === selectedModelId) ?? BLOCKCHAIN_MODELS[0];

  // 4. Smart Contract Interactive Condition Simulator state
  const [scConditions, setScConditions] = useState({
    billOfLading: true,
    customsCleared: false,
    escrowFunded: true,
  });
  const allScMet =
    scConditions.billOfLading && scConditions.customsCleared && scConditions.escrowFunded;

  // 5. DEX vs CEX Switcher state
  const [exchangeTab, setExchangeTab] = useState<'compare' | 'dex' | 'cex'>('compare');

  // 6. DePIN Active Pillar state
  const [activeDepinId, setActiveDepinId] = useState(DEPIN_PILLARS[0].id);
  const activeDepin = DEPIN_PILLARS.find((d) => d.id === activeDepinId) ?? DEPIN_PILLARS[0];

  return (
    <section id="phan-1" className="py-16 lg:py-24 border-b border-[#DAE4E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-sm font-semibold text-[#006B68] tracking-wide">
            Phần 01 · Trang 3–12
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#042E2D] tracking-tight">
            Tổng quan về công nghệ Blockchain và Tài sản mã hóa (TSMH)
          </h2>
          <p className="mt-4 text-base text-[#4A6361] leading-relaxed">
            Blockchain (Chuỗi khối) là một cơ sở dữ liệu phân tán, hoạt động như một sổ cái số được duy trì bởi mạng lưới các nút (nodes) ngang hàng. Dữ liệu được ghi thành từng khối (block) liên kết bất biến bằng mật mã học, loại bỏ nhu cầu về trung gian tin cậy.
          </p>
        </div>

        {/* 1.1 Core Concept + 3 Components + Interactive Chain Simulator (Page 4) */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DAE4E3] rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#EBF4F4] text-[#006B68] flex items-center justify-center mb-4">
                <Database className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#042E2D]">
                1. Sổ cái phân tán (Distributed Ledger)
              </h3>
              <p className="mt-2 text-sm text-[#4A6361] leading-relaxed">
                Mọi nút (node) trong mạng đều lưu trữ một bản sao sổ cái đồng bộ, minh bạch và chống giả mạo dữ liệu.
              </p>
            </div>

            <div className="bg-white border border-[#DAE4E3] rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#EBF4F4] text-[#006B68] flex items-center justify-center mb-4">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#042E2D]">
                2. Mạng ngang hàng (Peer-to-Peer – P2P)
              </h3>
              <p className="mt-2 text-sm text-[#4A6361] leading-relaxed">
                Các nút kết nối trực tiếp với nhau, thực hiện truyền tin và xác thực giao dịch không qua máy chủ hay trung gian tập trung.
              </p>
            </div>

            <div className="bg-white border border-[#DAE4E3] rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#EBF4F4] text-[#006B68] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#042E2D]">
                3. Cơ chế đồng thuận (Consensus Mechanism)
              </h3>
              <p className="mt-2 text-sm text-[#4A6361] leading-relaxed">
                Các nút thống nhất tính hợp lệ của khối dữ liệu mới trước khi ghi vĩnh viễn vào chuỗi (PoW, PoS...).
              </p>
            </div>
          </div>

          {/* Interactive Blockchain & Merkle Structure Simulator */}
          <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
              <div>
                <h3 className="font-display text-xl font-bold text-[#042E2D]">
                  Mô phỏng tương tác: Cấu trúc Chuỗi khối &amp; Tính Bất biến
                </h3>
                <p className="mt-1 text-sm text-[#4A6361]">
                  Thử chỉnh sửa nội dung giao dịch ở Khối #1 hoặc #2 để quan sát mã băm (Hash) lập tức phá vỡ liên kết toàn bộ các khối phía sau.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetChain}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#042E2D] bg-[#F1F6F6] hover:bg-[#E2ECEB] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Khôi phục chuỗi gốc</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {computedChain.map((block, idx) => (
                <div
                  key={block.index}
                  className={`rounded-xl border p-5 transition-colors ${
                    block.valid
                      ? 'bg-[#F8FAFA] border-[#CFE0DF]'
                      : 'bg-[#FEF2F2] border-[#FCA5A5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/5">
                    <span className="font-display font-bold text-base text-[#042E2D]">
                      Khối #{block.index}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        block.valid ? 'text-[#006B68]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {block.valid ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Hợp lệ</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                          <span>Bị sai lệch</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Header fields */}
                  <div className="mt-3 space-y-2 text-xs font-mono">
                    <div>
                      <span className="text-[#4A6361] block font-sans">Mã băm khối trước (Prev Hash)</span>
                      <span className="text-[#0F2423] break-all">{block.prevHash}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[#4A6361] block font-sans">Dấu thời gian</span>
                        <span className="text-[#0F2423] tabular-nums">{block.timestamp.split(' ')[1]}</span>
                      </div>
                      <div>
                        <span className="text-[#4A6361] block font-sans">Nonce</span>
                        <span className="text-[#0F2423] tabular-nums">{block.nonce}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[#4A6361] block font-sans">Gốc cây Merkle (Merkle Root)</span>
                      <span className="text-[#006B68]">{block.merkleRoot}</span>
                    </div>
                  </div>

                  {/* Body editable transaction */}
                  <div className="mt-3 pt-3 border-t border-black/5">
                    <label
                      htmlFor={`block-data-${block.index}`}
                      className="block text-xs font-medium text-[#4A6361] mb-1.5"
                    >
                      Dữ liệu giao dịch (Body — thử sửa để kiểm chứng):
                    </label>
                    <input
                      id={`block-data-${block.index}`}
                      type="text"
                      value={block.data}
                      onChange={(e) => handleEditBlockData(idx, e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#CBD8D7] rounded-lg text-[#0F2423] focus:outline-none focus:ring-2 focus:ring-[#006B68]"
                    />
                  </div>

                  {/* Output Hash & Mine action */}
                  <div className="mt-3 pt-3 border-t border-black/5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#4A6361]">Mã băm hiện tại (Hash)</span>
                      <span
                        className={`font-mono text-xs font-semibold break-all ${
                          block.valid ? 'text-[#006B68]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {block.hash}
                      </span>
                    </div>
                    {!block.valid && (
                      <button
                        type="button"
                        onClick={() => handleRemineBlock(idx)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-md cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Đào lại</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Merkle Tree visual summary & Key Takeaway */}
            <div className="mt-6 pt-5 border-t border-[#DAE4E3] flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
              <p className="text-[#0F2423]">
                <strong className="font-semibold text-[#006B68]">Điểm đặc trưng:</strong> Một khi dữ liệu đã được mạng lưới chấp nhận thì không thể sửa đổi hoặc xóa bỏ, đảm bảo tính toàn vẹn tuyệt đối.
              </p>
              <span className="font-mono text-xs text-[#4A6361] whitespace-nowrap shrink-0">
                Cây Merkle: TX1..TX4 → H1..H4 → H_IJ / H_LH → H_HASH
              </span>
            </div>
          </div>
        </div>

        {/* 1.2 How Blockchain Works: 7-Step Interactive Flow (Page 5) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Quy trình vận hành · Trang 5</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Cách thức hoạt động của Blockchain (7 bước)
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlayingSteps((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {isPlayingSteps ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tạm dừng</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Chạy mô phỏng</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingSteps(false);
                  setActiveStep((s) => (s >= 7 ? 1 : s + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#042E2D] bg-[#F1F6F6] hover:bg-[#E2ECEB] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Bước tiếp</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 7-step clickable selector rail */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {BLOCKCHAIN_7_STEPS.map((item) => {
              const active = activeStep === item.step;
              const passed = item.step < activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    setIsPlayingSteps(false);
                    setActiveStep(item.step);
                  }}
                  className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#042E2D] text-white border-[#042E2D]'
                      : passed
                      ? 'bg-[#EBF4F4] text-[#042E2D] border-[#BDD6D4]'
                      : 'bg-[#F8FAFA] text-[#4A6361] border-[#DAE4E3] hover:border-[#006B68]/50'
                  }`}
                >
                  <div
                    className={`font-mono text-xs font-bold tabular-nums ${
                      active ? 'text-[#F2BE38]' : 'text-[#006B68]'
                    }`}
                  >
                    Bước 0{item.step}
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-snug line-clamp-2">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active step spotlight */}
          <div className="mt-6 p-6 rounded-xl bg-[#F4F8F8] border border-[#DAE4E3] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 text-xs font-mono text-[#006B68]">
                <span className="font-bold">BƯỚC {activeStep} / 7</span>
                <span aria-hidden="true">·</span>
                <span>{BLOCKCHAIN_7_STEPS[activeStep - 1].en}</span>
              </div>
              <h4 className="mt-2 font-display text-xl font-bold text-[#042E2D]">
                {BLOCKCHAIN_7_STEPS[activeStep - 1].title}
              </h4>
              <p className="mt-2 text-sm sm:text-base text-[#364F4D] leading-relaxed">
                {BLOCKCHAIN_7_STEPS[activeStep - 1].detail}
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center justify-center">
              {/* Animated SVG visual for current step */}
              <svg viewBox="0 0 260 110" className="w-full max-w-[260px] h-auto" aria-hidden="true">
                <rect x="8" y="34" width="52" height="42" rx="8" fill={activeStep === 1 ? '#006B68' : '#E2ECEB'} />
                <text x="34" y="59" textAnchor="middle" fontSize="10" fontWeight="600" fill={activeStep === 1 ? '#fff' : '#042E2D'}>
                  Client
                </text>

                <line x1="60" y1="55" x2="96" y2="55" stroke={activeStep >= 2 ? '#006B68' : '#CBD8D7'} strokeWidth="2" strokeDasharray="4 3" />

                <circle cx="128" cy="55" r="28" fill={activeStep >= 2 && activeStep <= 4 ? '#006B68' : '#E2ECEB'} />
                <text x="128" y="52" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={activeStep >= 2 && activeStep <= 4 ? '#fff' : '#042E2D'}>
                  P2P Nodes
                </text>
                <text x="128" y="65" textAnchor="middle" fontSize="8.5" fill={activeStep >= 2 && activeStep <= 4 ? '#F2BE38' : '#4A6361'}>
                  {activeStep === 3 ? 'Validate' : activeStep === 4 ? 'Verified' : 'Broadcast'}
                </text>

                <line x1="156" y1="55" x2="192" y2="55" stroke={activeStep >= 5 ? '#D49B1A' : '#CBD8D7'} strokeWidth="2" strokeDasharray="4 3" />

                <rect x="192" y="28" width="60" height="54" rx="8" fill={activeStep >= 5 ? '#042E2D' : '#E2ECEB'} />
                <text x="222" y="52" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={activeStep >= 5 ? '#F2BE38' : '#042E2D'}>
                  {activeStep === 7 ? 'Hoàn tất' : 'Block #N'}
                </text>
                <text x="222" y="66" textAnchor="middle" fontSize="8.5" fill={activeStep >= 5 ? '#C7DFDD' : '#4A6361'}>
                  {activeStep === 5 ? 'Đóng gói' : activeStep === 6 ? 'Gắn chuỗi' : activeStep === 7 ? 'Đồng bộ' : 'Sổ cái'}
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* 1.3 Six Core Characteristics (Page 6) */}
        <div>
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Đặc trưng cốt lõi · Trang 6</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              6 đặc điểm nổi bật của công nghệ Blockchain
            </h3>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BLOCKCHAIN_6_TRAITS.map((trait, index) => (
              <div
                key={trait.id}
                className="bg-white border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#D49B1A]">
                    0{index + 1}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#042E2D]">
                    {trait.title}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#4A6361] leading-relaxed">
                    {trait.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#006B68] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#006B68] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 1.4 Classification & Comparison of 4 Blockchain Models (Page 7) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Kiến trúc triển khai · Trang 7</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Phân loại và so sánh 4 mô hình Blockchain
              </h3>
            </div>
            {/* Segmented functional selector */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1F6F6] rounded-lg">
              {BLOCKCHAIN_MODELS.map((model) => {
                const active = model.id === selectedModelId;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelectedModelId(model.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#042E2D] text-white'
                        : 'text-[#4A6361] hover:text-[#042E2D]'
                    }`}
                  >
                    {model.name.replace(' Blockchain', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Detail Spotlight for Selected Model */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <h4 className="font-display text-2xl font-bold text-[#042E2D]">
                    {selectedModel.name}
                  </h4>
                  <span className="text-sm font-medium text-[#006B68]">
                    ({selectedModel.subtitle})
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-base text-[#364F4D] leading-relaxed">
                  {selectedModel.tagline}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#F4F9F9] border border-[#DAE4E3]">
                  <div className="text-xs font-semibold text-[#006B68]">Ưu điểm</div>
                  <p className="mt-1.5 text-sm text-[#0F2423] leading-relaxed">
                    {selectedModel.pros}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#FDF8F6] border border-[#EED9D2]">
                  <div className="text-xs font-semibold text-[#9A3412]">Nhược điểm</div>
                  <p className="mt-1.5 text-sm text-[#0F2423] leading-relaxed">
                    {selectedModel.cons}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-sm">
                <div>
                  <span className="font-semibold text-[#042E2D]">Nền tảng tiêu biểu: </span>
                  <span className="text-[#4A6361]">{selectedModel.examples.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#042E2D]">Ứng dụng ngân hàng: </span>
                  <span className="text-[#006B68] font-medium">{selectedModel.bankingUseCases}</span>
                </div>
              </div>
            </div>

            {/* Visual Performance Profile Bars */}
            <div className="lg:col-span-5 bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-5 space-y-4">
              <div className="text-xs font-semibold text-[#4A6361]">
                Hồ sơ kỹ thuật · Cấp quyền: <span className="text-[#042E2D]">{selectedModel.permission}</span>
              </div>
              {[
                { label: 'Tốc độ xử lý', desc: selectedModel.speedLabel, value: selectedModel.speedScore },
                { label: 'Mức độ minh bạch', desc: selectedModel.transparencyLabel, value: selectedModel.transparencyScore },
                { label: 'Tính phi tập trung', desc: selectedModel.decentralizationLabel, value: selectedModel.decentralizationScore },
                { label: 'Tối ưu chi phí', desc: selectedModel.costLabel, value: selectedModel.costEfficiencyScore },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-[#042E2D]">{metric.label}</span>
                    <span className="text-[#4A6361] text-right">{metric.desc}</span>
                  </div>
                  <div className="h-2 w-full bg-[#E2ECEB] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#006B68] rounded-full transition-[width] duration-300"
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full 4-Model Summary Strip */}
          <div className="mt-6 pt-5 border-t border-[#DAE4E3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {BLOCKCHAIN_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModelId(m.id)}
                className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  m.id === selectedModelId
                    ? 'border-[#006B68] bg-[#EBF4F4]/60'
                    : 'border-transparent bg-[#F8FAFA] hover:border-[#DAE4E3]'
                }`}
              >
                <span className="font-semibold text-[#042E2D] block">{m.name}</span>
                <span className="text-[#4A6361] mt-0.5 block">{m.summaryPick}</span>
              </button>
            ))}
          </div>

          {/* Expert Consensus Mechanism Comparison for Banking MIS */}
          <div className="mt-6 pt-6 border-t border-[#DAE4E3] space-y-4">
            <div>
              <div className="font-mono text-xs font-semibold text-[#006B68]">
                Góc nhìn chuyên sâu kiến trúc · Cơ chế Đồng thuận (Consensus)
              </div>
              <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                Vì sao mạng Ngân hàng ưu tiên PBFT / Raft / QBFT thay vì Proof of Work?
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#DAE4E3] text-[#4A6361]">
                    <th className="py-2.5 pr-4 font-semibold">Cơ chế đồng thuận</th>
                    <th className="py-2.5 pr-4 font-semibold">Nền tảng tiêu biểu</th>
                    <th className="py-2.5 pr-4 font-semibold">Tính cuối cùng (Finality)</th>
                    <th className="py-2.5 pr-4 font-semibold">Thông lượng</th>
                    <th className="py-2.5 font-semibold">Mức độ phù hợp với Ngân hàng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBF0F0] text-[#0F2423]">
                  {CONSENSUS_COMPARISON.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 pr-4 font-semibold text-[#042E2D] whitespace-nowrap">{row.name}</td>
                      <td className="py-3 pr-4 text-[#4A6361]">{row.usedBy}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#006B68] whitespace-nowrap">{row.finality}</td>
                      <td className="py-3 pr-4 font-mono text-xs tabular-nums whitespace-nowrap">{row.throughput}</td>
                      <td className="py-3 text-[#364F4D] leading-relaxed">{row.bankSuitability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 1.5 Smart Contract & Interactive EVM Simulator (Page 8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Tự động hóa thỏa thuận · Trang 8</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Hợp đồng thông minh (Smart Contract)
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4A6361] leading-relaxed">
                Là các chương trình/ứng dụng được lưu trữ và chạy trên Blockchain (ngoại trừ Bitcoin, hầu hết blockchain thế hệ thứ 2 trở đi như Ethereum, Solana, Hyperledger Fabric, Polkadot... đều hỗ trợ Smart Contract), tự động kích hoạt khi thỏa mãn các điều kiện xác định trước mà không cần trung gian.
              </p>

              {/* 6-step process grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  ['01', 'Xác định thỏa thuận (Identify Agreement)', 'Các bên thống nhất cơ hội hợp tác và kết quả đầu ra mong muốn.'],
                  ['02', 'Thiết lập điều kiện (Set Conditions)', 'Quy định rõ các điều kiện kích hoạt thực thi tự động.'],
                  ['03', 'Lập trình logic nghiệp vụ (Code Business Logic)', 'Chuyển hóa điều khoản thành mã nguồn (VD: Solidity).'],
                  ['04', 'Mã hóa & đưa lên Blockchain', 'Biên dịch thành EVM Bytecode, triển khai lên chuỗi khối bảo mật.'],
                  ['05', 'Thực thi & xử lý (Execution)', 'Mã tự chạy trên máy ảo EVM khi điều kiện thỏa mãn, ghi nhận kết quả.'],
                  ['06', 'Cập nhật mạng lưới (Network Updates)', 'Toàn bộ các nút trên mạng đồng bộ hóa sổ cái mới nhất.'],
                ].map(([num, title, desc]) => (
                  <div key={num} className="p-3.5 rounded-lg bg-[#F8FAFA] border border-[#E2ECEB]">
                    <div className="font-mono text-xs font-semibold text-[#D49B1A]">{num}</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#042E2D]">{title}</div>
                    <p className="mt-1 text-xs text-[#4A6361] leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DAE4E3] font-mono text-xs text-[#4A6361] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#042E2D]">Luồng biên dịch EVM:</span>
              <span>Solidity Code</span>
              <span aria-hidden="true">→</span>
              <span>Ethereum Compiler</span>
              <span aria-hidden="true">→</span>
              <span>EVM Bytecode</span>
              <span aria-hidden="true">→</span>
              <span>Ethereum Virtual Machine</span>
              <span aria-hidden="true">→</span>
              <span className="text-[#006B68] font-semibold">Deployed Contract (Block)</span>
            </div>
          </div>

          {/* Interactive Smart Contract Escrow Sandbox */}
          <div className="lg:col-span-5 bg-[#042E2D] text-white rounded-xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#F2BE38]">Thử nghiệm Smart Contract</span>
                <Cpu className="w-4 h-4 text-[#99C7C4]" aria-hidden="true" />
              </div>
              <h4 className="mt-2 font-display text-lg font-bold">
                Giải ngân Thư tín dụng (L/C) tự động
              </h4>
              <p className="mt-1.5 text-xs text-[#B2CECC] leading-relaxed">
                Kích hoạt đầy đủ 3 điều kiện nghiệp vụ bên dưới để quan sát hợp đồng thông minh tự động giải ngân thanh toán không cần duyệt thủ công.
              </p>

              {/* Toggleable conditions */}
              <div className="mt-5 space-y-3">
                {[
                  {
                    key: 'escrowFunded' as const,
                    label: '1. Ký quỹ đủ 450,000 USDC vào hợp đồng',
                  },
                  {
                    key: 'billOfLading' as const,
                    label: '2. Xác nhận vận đơn số (e-Bill of Lading)',
                  },
                  {
                    key: 'customsCleared' as const,
                    label: '3. Oracle xác thực thông quan hải quan',
                  },
                ].map((cond) => {
                  const checked = scConditions[cond.key];
                  return (
                    <button
                      key={cond.key}
                      type="button"
                      onClick={() =>
                        setScConditions((prev) => ({ ...prev, [cond.key]: !prev[cond.key] }))
                      }
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        checked
                          ? 'bg-[#006B68]/45 border-[#2DD4BF]/60 text-white'
                          : 'bg-white/5 border-white/15 text-[#B2CECC] hover:bg-white/10'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium">{cond.label}</span>
                      <span className="font-mono text-xs font-semibold shrink-0">
                        {checked ? 'TRUE' : 'FALSE'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Solidity-like execution output */}
            <div className="mt-6 pt-5 border-t border-white/15">
              <div className="font-mono text-xs bg-black/30 rounded-lg p-4 space-y-1.5 text-[#C7DFDD]">
                <div className="text-[#99C7C4]">if (escrow &amp;&amp; billOfLading &amp;&amp; customs) {'{'}</div>
                <div className="pl-4">transfer(exporterWallet, 450_000_USDC);</div>
                <div className="text-[#99C7C4]">{'}'}</div>
              </div>
              <div
                className={`mt-4 px-4 py-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${
                  allScMet
                    ? 'bg-[#F2BE38] text-[#042E2D]'
                    : 'bg-white/10 text-[#C7DFDD]'
                }`}
              >
                {allScMet ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>ĐÃ THỰC THI: Giải ngân tức thời 450,000 USDC và ghi nhận vĩnh viễn lên Block!</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>ĐANG CHỜ: Cần đủ 3/3 điều kiện hợp lệ để kích hoạt giải ngân tự động.</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 1.6 Four Core Blockchain Products (Page 9) */}
        <div>
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Sản phẩm cơ sở · Trang 9</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              4 nhóm sản phẩm cơ bản ứng dụng Blockchain
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_PRODUCTS.map((prod) => (
              <div
                key={prod.num}
                className="bg-white border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#EBF0F0]">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#D49B1A]">
                        {prod.num}
                      </span>
                      <h4 className="font-display text-lg font-bold text-[#042E2D]">
                        {prod.title}
                      </h4>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-base sm:text-lg font-bold text-[#006B68] tabular-nums">
                        {prod.headlineMetric}
                      </div>
                      <div className="text-[11px] text-[#4A6361]">{prod.metricNote}</div>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#364F4D] leading-relaxed">
                    {prod.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#006B68] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 1.7 Application Domains, DeFi Ecosystem & DEX vs CEX (Page 10) */}
        <div className="space-y-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Ứng dụng đa ngành · Trang 10</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Các lĩnh vực ứng dụng, Hệ sinh thái DeFi &amp; Phân biệt DEX vs CEX
            </h3>
          </div>

          {/* 7 Industry Domains */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APPLICATION_DOMAINS.map((domain, i) => (
              <div
                key={domain.title}
                className={`bg-white border border-[#DAE4E3] rounded-xl p-5 ${
                  i === 0 ? 'sm:col-span-2 lg:col-span-2 bg-[#F2F8F8]' : ''
                }`}
              >
                <div className="font-mono text-xs text-[#006B68]">0{i + 1}</div>
                <h4 className="mt-1 font-display text-base font-bold text-[#042E2D]">
                  {domain.title}
                </h4>
                <p className="mt-1.5 text-sm text-[#4A6361] leading-relaxed">{domain.desc}</p>
              </div>
            ))}
          </div>

          {/* DeFi Ecosystem + DApp definition */}
          <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Hệ sinh thái Tài chính Phi tập trung (DeFi)
                </h4>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DEFI_MODULES.map((m) => (
                    <div
                      key={m.name}
                      className="p-3.5 rounded-lg bg-[#F8FAFA] border border-[#E2ECEB]"
                    >
                      <div className="text-xs font-semibold text-[#006B68]">{m.name}</div>
                      <div className="mt-0.5 text-xs text-[#4A6361]">{m.vi}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4 p-5 rounded-xl bg-[#042E2D] text-white">
                <div className="font-mono text-xs text-[#F2BE38]">Ứng dụng phi tập trung (DApp)</div>
                <p className="mt-2 text-sm text-[#D6E8E7] leading-relaxed">
                  Các ứng dụng hoạt động trực tiếp trên mạng lưới blockchain thông qua Hợp đồng thông minh (Smart Contract), không bị kiểm soát bởi một máy chủ trung tâm duy nhất.
                </p>
              </div>
            </div>

            {/* Interactive DEX vs CEX Comparison */}
            <div className="pt-6 border-t border-[#DAE4E3]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Phân biệt hệ thống giao dịch tiền mã hóa: DEX vs CEX
                </h4>
                <div className="flex items-center gap-1 p-1 bg-[#F1F6F6] rounded-lg self-start">
                  {[
                    { id: 'compare' as const, label: 'So sánh song song' },
                    { id: 'dex' as const, label: 'Chỉ xem DEX' },
                    { id: 'cex' as const, label: 'Chỉ xem CEX' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExchangeTab(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        exchangeTab === tab.id
                          ? 'bg-white text-[#042E2D] shadow-xs'
                          : 'text-[#4A6361] hover:text-[#042E2D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {(exchangeTab === 'compare' || exchangeTab === 'dex') && (
                  <div
                    className={`rounded-xl border border-[#DAE4E3] p-6 bg-[#F8FAFA] ${
                      exchangeTab === 'dex' ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="text-xs font-mono font-semibold text-[#006B68]">
                      DEX · Decentralized Exchange
                    </div>
                    <h5 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                      Sàn giao dịch Phi tập trung (DEX)
                    </h5>
                    <p className="mt-2 text-xs text-[#4A6361]">
                      Nền tảng tiêu biểu: <strong className="text-[#042E2D]">Uniswap · PancakeSwap · Curve · 1inch · dYdX</strong>
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-[#364F4D]">
                      <li>• Giao dịch trực tiếp ngang hàng (P2P) thông qua Smart Contract.</li>
                      <li>• Không cần trung gian; người dùng tự nắm giữ tài sản (Non-custodial).</li>
                      <li>• Bảo mật, ẩn danh, không yêu cầu xác thực danh tính KYC.</li>
                    </ul>
                  </div>
                )}

                {(exchangeTab === 'compare' || exchangeTab === 'cex') && (
                  <div
                    className={`rounded-xl border border-[#DAE4E3] p-6 bg-[#FBF9F2] ${
                      exchangeTab === 'cex' ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="text-xs font-mono font-semibold text-[#B88414]">
                      CEX · Centralized Exchange
                    </div>
                    <h5 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                      Sàn giao dịch Tập trung (CEX)
                    </h5>
                    <p className="mt-2 text-xs text-[#4A6361]">
                      Nền tảng tiêu biểu: <strong className="text-[#042E2D]">Binance · OKX · Coinbase · Bybit</strong>
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-[#364F4D]">
                      <li>• Vận hành bởi tổ chức trung tâm; sàn giữ hộ tài sản (Custodial).</li>
                      <li>• Thanh khoản lớn, tốc độ khớp lệnh cực nhanh, dễ tiếp cận người dùng phổ thông.</li>
                      <li>• Hỗ trợ nạp/rút tiền pháp định (Fiat gateway); bắt buộc xác thực KYC.</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 1.8 Web3 Evolution & DePIN 4-Pillar Explorer (Pages 11–12) */}
        <div className="space-y-8">
          {/* Web 1.0 -> Web 2.0 -> Web 3.0 */}
          <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Tiến hóa Internet · Trang 11</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Web3 — Thế hệ tiếp theo của Internet
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#4A6361] max-w-3xl leading-relaxed">
              Web3 là thế hệ tiếp theo của internet, nơi người dùng kiểm soát dữ liệu, danh tính và tài sản kỹ thuật số của chính mình thông qua các công nghệ phi tập trung như blockchain.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  era: 'Web 1.0',
                  years: '1900s – 2000',
                  mode: 'Chỉ đọc (Read-only)',
                  desc: 'Các trang web HTML tĩnh, tương tác một chiều từ nhà cung cấp nội dung tới người đọc.',
                  examples: 'HTML Pages, LiveJournal',
                  highlight: false,
                },
                {
                  era: 'Web 2.0',
                  years: '2000 – 2020s',
                  mode: 'Đọc & Ghi (Interactive)',
                  desc: 'Lấy thông tin và nền tảng tập trung làm trung tâm; người dùng tạo nội dung nhưng dữ liệu do Big Tech kiểm soát.',
                  examples: 'Meta, YouTube, Spotify, AWS, Netflix, Wikipedia',
                  highlight: false,
                },
                {
                  era: 'Web 3.0',
                  years: '2020s trở đi',
                  mode: 'Đọc, Ghi & Sở hữu (Decentralized)',
                  desc: 'Lấy người dùng làm trung tâm, phi tập trung, riêng tư và bảo mật; kết hợp Blockchain, tài sản số và AI/tìm kiếm ngữ nghĩa.',
                  examples: 'Blockchain, Smart Contracts, dApps, AI / Semantic',
                  highlight: true,
                },
              ].map((w) => (
                <div
                  key={w.era}
                  className={`rounded-xl p-6 border ${
                    w.highlight
                      ? 'bg-[#042E2D] text-white border-[#042E2D]'
                      : 'bg-[#F8FAFA] text-[#0F2423] border-[#DAE4E3]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-xl font-bold">{w.era}</span>
                    <span className={`font-mono text-xs ${w.highlight ? 'text-[#F2BE38]' : 'text-[#4A6361]'}`}>
                      {w.years}
                    </span>
                  </div>
                  <div className={`mt-1 text-xs font-semibold ${w.highlight ? 'text-[#7EEAD4]' : 'text-[#006B68]'}`}>
                    {w.mode}
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${w.highlight ? 'text-[#C7DFDD]' : 'text-[#4A6361]'}`}>
                    {w.desc}
                  </p>
                  <div className={`mt-4 pt-3 border-t text-xs ${w.highlight ? 'border-white/15 text-[#99C7C4]' : 'border-[#DAE4E3] text-[#4A6361]'}`}>
                    Tiêu biểu: {w.examples}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DePIN Interactive Explorer (Page 12) */}
          <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
              <div className="max-w-3xl">
                <p className="font-mono text-xs text-[#006B68] font-semibold">Xu hướng hạ tầng · Trang 12</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                  DePIN — Mạng lưới Cơ sở hạ tầng Vật lý Phi tập trung
                </h3>
                <p className="mt-2 text-sm text-[#4A6361] leading-relaxed">
                  Decentralized Physical Infrastructure Networks sử dụng blockchain và phần thưởng token để huy động, quản lý và vận hành tài nguyên thực tế (điện toán, lưu trữ, viễn thông, cảm biến) từ cộng đồng.
                </p>
              </div>
            </div>

            {/* Interactive 4-Pillar Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {DEPIN_PILLARS.map((pillar) => {
                const active = pillar.id === activeDepinId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveDepinId(pillar.id)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#006B68] text-white border-[#006B68]'
                        : 'bg-[#F8FAFA] text-[#364F4D] border-[#DAE4E3] hover:border-[#006B68]/60'
                    }`}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 p-6 rounded-xl bg-[#F4F8F8] border border-[#DAE4E3]">
                <div className="font-mono text-xs text-[#006B68] font-semibold">{activeDepin.en}</div>
                <h4 className="mt-1 font-display text-xl font-bold text-[#042E2D]">
                  {activeDepin.title}
                </h4>
                <p className="mt-3 text-sm text-[#364F4D] leading-relaxed">{activeDepin.desc}</p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeDepin.projects.map((proj) => (
                  <div
                    key={proj.name}
                    className="p-4 rounded-xl border border-[#DAE4E3] bg-white"
                  >
                    <div className="font-display text-sm font-bold text-[#042E2D]">{proj.name}</div>
                    <p className="mt-1 text-xs text-[#4A6361] leading-relaxed">{proj.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DAE4E3] flex items-start gap-3 text-sm text-[#0F2423]">
              <Users className="w-5 h-5 text-[#D49B1A] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-[#042E2D]">Ưu điểm vượt trội của DePIN:</strong> Cắt giảm đến <strong>70–90%</strong> chi phí đầu tư hạ tầng, xóa bỏ độc quyền công nghệ, tối ưu hóa tài nguyên nhàn rỗi và chia sẻ doanh thu trực tiếp đến cộng đồng.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
