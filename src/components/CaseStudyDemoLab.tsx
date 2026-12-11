import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Coins,
  FileCheck2,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';

type DemoTab = 'treasury' | 'rwa' | 'contour';

const CORRIDORS = [
  {
    id: 'kinexys',
    label: 'JPMorgan Kinexys (JPM Coin)',
    route: 'New York (USD) → Singapore (USD/SGD)',
    rail: 'Permissioned EVM · Tokenized Deposit 1:1',
    swiftFeePct: 0.0045,
    onchainFeeUsd: 18,
    swiftDays: '2–3 ngày làm việc',
    onchainSec: '3,8 giây',
    note: 'Tập đoàn đa quốc gia chuyển ngân quỹ nội bộ 24/7, loại bỏ thời gian chờ cuối tuần và giải phóng vốn lưu động tức thì.',
  },
  {
    id: 'dbs',
    label: 'DBS Token Services',
    route: 'Singapore (SGD) → Đối tác ASEAN (Treasury Token)',
    rail: 'DBS Permissioned EVM · Conditional Smart Contract',
    swiftFeePct: 0.004,
    onchainFeeUsd: 12,
    swiftDays: '2–4 ngày làm việc',
    onchainSec: '6,2 giây',
    note: 'Cho phép lập trình điều kiện giải ngân tự động (Conditional Payment) ngay khi kho bãi xác nhận giao hàng.',
  },
  {
    id: 'ripple',
    label: 'RippleNet ODL (TPBank – Nhật Bản)',
    route: 'Tokyo (JPY) → TP.HCM (VND)',
    rail: 'XRPL On-Demand Liquidity · Thanh khoản tức thời',
    swiftFeePct: 0.0065,
    onchainFeeUsd: 24,
    swiftDays: '2–5 ngày làm việc',
    onchainSec: '4,5 giây',
    note: 'Case study triển khai thực tế tại Việt Nam từ 2019: không cần khóa sẵn vốn trên tài khoản Nostro/Vostro, giảm 40–60% chi phí.',
  },
];

const RWA_ASSETS = [
  {
    id: 'buidl',
    name: 'Quỹ BlackRock BUIDL',
    assetClass: 'Trái phiếu Kho bạc Mỹ ngắn hạn (US T-Bills)',
    apy: 4.85,
    payoutFreq: 'Hàng ngày (Daily Rebasing)',
    minTicket: 10000,
    settlement: 'T+0 (Đổi USDC 24/7)',
    standard: 'ERC-20 Whitelisted (Securitize)',
  },
  {
    id: 'hksar',
    name: 'Trái phiếu Xanh HKSAR',
    assetClass: 'Trái phiếu Chính quyền Hồng Kông đa tiền tệ (HKD/USD/EUR/RMB)',
    apy: 3.9,
    payoutFreq: 'Tự động theo kỳ coupon Smart Contract',
    minTicket: 10000,
    settlement: 'T+1 (So với T+5 truyền thống)',
    standard: 'HSBC Orion + CMU Registry',
  },
  {
    id: 'realt',
    name: 'Bất động sản phân mảnh RealT',
    assetClass: 'Sở hữu phân mảnh nhà cho thuê qua pháp nhân LLC',
    apy: 7.2,
    payoutFreq: 'Hàng tuần bằng USDC trực tiếp về ví',
    minTicket: 1000,
    settlement: 'T+0 (Giao dịch 24/7)',
    standard: 'ERC-20 KYC-Gated (Gnosis/Ethereum)',
  },
];

const CONTOUR_STEPS = [
  {
    actor: '1. Nhà nhập khẩu Việt Nam',
    org: 'Doanh nghiệp XNK',
    action: 'Khởi tạo hồ sơ đề nghị mở L/C trị giá 1.200.000 USD trực tiếp trên mạng liên minh Contour.',
    hash: '0x7A4F...19C2',
  },
  {
    actor: '2. Ngân hàng phát hành (Big4 VN)',
    org: 'BIDV / Vietcombank / VietinBank',
    action: 'Thẩm định hạn mức tín dụng, ký số mật mã và phát hành L/C điện tử lên sổ cái chia sẻ (chỉ các bên liên quan được giải mã).',
    hash: '0x3B91...8E04',
  },
  {
    actor: '3. Ngân hàng thông báo quốc tế',
    org: 'HSBC / Standard Chartered',
    action: 'Nhận và xác thực tức thời tính nguyên bản của L/C số trong vài phút thay vì chuyển phát điện SWIFT/giấy mất nhiều ngày.',
    hash: '0x9C12...44B7',
  },
  {
    actor: '4. Nhà xuất khẩu & Hãng tàu',
    org: 'Nhà cung cấp & e-Bill of Lading',
    action: 'Tải lên vận đơn điện tử (e-B/L) và hóa đơn thương mại; hệ thống tự động đối chiếu dữ liệu loại bỏ sai khác chứng từ.',
    hash: '0x5D60...F2A1',
  },
  {
    actor: '5. Đồng thuận & Thanh toán',
    org: 'Hoàn tất trong ~24 giờ',
    action: 'Tất cả 4 bên xác nhận đồng thuận trên R3 Corda/Contour — rút ngắn chu kỳ từ 7–10 ngày xuống còn ~24 giờ, giảm >90% chứng từ giấy.',
    hash: '0xE8F3...77D9',
  },
];

export default function CaseStudyDemoLab() {
  const [activeTab, setActiveTab] = useState<DemoTab>('treasury');

  // Demo 1 state: Treasury & Cross-border
  const [corridorId, setCorridorId] = useState(CORRIDORS[0].id);
  const [amountUsd, setAmountUsd] = useState(2500000);
  const [conditionalMode, setConditionalMode] = useState(false);
  const [conditionVerified, setConditionVerified] = useState(false);
  const [txReceipt, setTxReceipt] = useState<{
    txId: string;
    amount: number;
    corridor: string;
    savedUsd: number;
    timestamp: string;
  } | null>(null);

  const corridor = CORRIDORS.find((c) => c.id === corridorId) ?? CORRIDORS[0];
  const swiftEstimatedFee = Math.round(amountUsd * corridor.swiftFeePct + 65);
  const savedCost = Math.max(0, swiftEstimatedFee - corridor.onchainFeeUsd);
  // Intraday liquidity freed (assuming 4.5% annual cost of capital locked for 3 days)
  const liquidityValueSaved = Math.round((amountUsd * 0.045 * 3) / 365);

  const executeTreasuryTx = () => {
    if (conditionalMode && !conditionVerified) return;
    const randHex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, '0')
      .toUpperCase();
    setTxReceipt({
      txId: `0xKNX${randHex}94A2`,
      amount: amountUsd,
      corridor: corridor.label,
      savedUsd: savedCost + liquidityValueSaved,
      timestamp: new Date().toLocaleTimeString('vi-VN'),
    });
  };

  // Demo 2 state: RWA Tokenization
  const [rwaId, setRwaId] = useState(RWA_ASSETS[0].id);
  const [rwaInvestment, setRwaInvestment] = useState(250000);
  const [holdingDays, setHoldingDays] = useState(90);
  const [rwaMinted, setRwaMinted] = useState(false);
  const [rwaRedeemed, setRwaRedeemed] = useState(false);

  const rwaAsset = RWA_ASSETS.find((r) => r.id === rwaId) ?? RWA_ASSETS[0];
  const estimatedYield = Math.round((rwaInvestment * (rwaAsset.apy / 100) * holdingDays) / 365);
  const tokenPrice = rwaAsset.id === 'realt' ? 50 : 1;
  const tokenCount = Math.floor(rwaInvestment / tokenPrice);

  // Demo 3 state: Contour L/C Big4 VN
  const [contourStep, setContourStep] = useState(1);

  return (
    <div className="bg-[#042E2D] text-white rounded-xl p-6 lg:p-8 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/15">
        <div>
          <p className="font-mono text-xs text-[#F2BE38] font-semibold">
            Phòng Lab mô phỏng Case Study thực tế · Trang 20 &amp; 22
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">
            Trải nghiệm trực tiếp 3 mô hình định chế tài chính điển hình
          </h3>
          <p className="mt-1.5 text-sm text-[#B8D4D2] max-w-2xl">
            Tương tác trực tiếp với quy trình thanh toán ngân quỹ 24/7, token hóa tài sản thực RWA và thư tín dụng số Contour mà các ngân hàng Big4 Việt Nam đã thử nghiệm thành công.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/10 rounded-lg self-start">
          {[
            { id: 'treasury' as const, label: '1. Kinexys / DBS / Ripple' },
            { id: 'rwa' as const, label: '2. BlackRock BUIDL & RWA' },
            { id: 'contour' as const, label: '3. L/C số Contour (Big4 VN)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-[#F2BE38] text-[#042E2D]'
                  : 'text-[#C7DFDD] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Treasury & Cross-border Demo */}
      {activeTab === 'treasury' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {/* Corridor selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {CORRIDORS.map((c) => {
                const active = c.id === corridorId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCorridorId(c.id);
                      setTxReceipt(null);
                    }}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#006B68] border-[#5EEAD4] text-white'
                        : 'bg-white/[0.05] border-white/15 text-[#C7DFDD] hover:bg-white/10'
                    }`}
                  >
                    <div className="font-display text-xs font-bold">{c.label}</div>
                    <div className="mt-1 text-[11px] opacity-85">{c.route}</div>
                  </button>
                );
              })}
            </div>

            {/* Amount slider */}
            <div className="p-5 rounded-xl bg-white/[0.06] border border-white/15 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="treasury-amount" className="text-xs font-semibold text-[#C7DFDD]">
                  Giá trị giao dịch ngân quỹ / xuyên biên giới (USD)
                </label>
                <span className="font-mono text-lg font-bold text-[#F2BE38] tabular-nums">
                  ${amountUsd.toLocaleString('en-US')}
                </span>
              </div>
              <input
                id="treasury-amount"
                type="range"
                min={100000}
                max={25000000}
                step={100000}
                value={amountUsd}
                onChange={(e) => {
                  setAmountUsd(Number(e.target.value));
                  setTxReceipt(null);
                }}
                className="w-full accent-[#F2BE38] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#99C7C4]">
                <span>$100K</span>
                <span>$5M</span>
                <span>$15M</span>
                <span>$25M</span>
              </div>

              {/* Conditional Payment toggle */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2.5 text-xs text-[#D6E8E7] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={conditionalMode}
                    onChange={(e) => {
                      setConditionalMode(e.target.checked);
                      setConditionVerified(false);
                      setTxReceipt(null);
                    }}
                    className="w-4 h-4 accent-[#F2BE38]"
                  />
                  <span>Bật chế độ Thanh toán có điều kiện (Programmable Payment)</span>
                </label>

                {conditionalMode && (
                  <button
                    type="button"
                    onClick={() => setConditionVerified((v) => !v)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      conditionVerified
                        ? 'bg-[#006B68] border-[#5EEAD4] text-white'
                        : 'bg-white/10 border-white/25 text-[#F2BE38]'
                    }`}
                  >
                    {conditionVerified ? 'Oracle: Đã xác nhận giao hàng' : 'Xác thực điều kiện Oracle'}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={executeTreasuryTx}
                disabled={conditionalMode && !conditionVerified}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] disabled:opacity-45 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>Thực hiện quyết toán On-chain 24/7</span>
              </button>
              <span className="text-xs text-[#99C7C4]">
                Hạ tầng: <strong className="text-white">{corridor.rail}</strong>
              </span>
            </div>
          </div>

          {/* Right: Live Comparison & On-Chain Settlement Receipt */}
          <div className="lg:col-span-5 bg-white/[0.06] border border-white/15 rounded-xl p-5 space-y-4">
            <div className="text-xs font-mono text-[#5EEAD4] font-semibold">
              Ước tính hiệu quả so với SWIFT truyền thống
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-black/25">
                <div className="text-[#99C7C4]">Thời gian SWIFT</div>
                <div className="mt-1 font-mono font-bold text-white">{corridor.swiftDays}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#006B68]/45 border border-[#5EEAD4]/35">
                <div className="text-[#99C7C4]">Thời gian On-chain</div>
                <div className="mt-1 font-mono font-bold text-[#5EEAD4]">{corridor.onchainSec}</div>
              </div>
              <div className="p-3 rounded-lg bg-black/25">
                <div className="text-[#99C7C4]">Phí ước tính SWIFT</div>
                <div className="mt-1 font-mono font-bold text-white tabular-nums">
                  ~${swiftEstimatedFee.toLocaleString('en-US')}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#006B68]/45 border border-[#5EEAD4]/35">
                <div className="text-[#99C7C4]">Phí On-chain + Vốn giải phóng</div>
                <div className="mt-1 font-mono font-bold text-[#F2BE38] tabular-nums">
                  Tiết kiệm ~${(savedCost + liquidityValueSaved).toLocaleString('en-US')}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#C7DFDD] leading-relaxed">{corridor.note}</p>

            {txReceipt ? (
              <div className="p-4 rounded-lg bg-[#006B68]/35 border border-[#5EEAD4]/60 space-y-1.5 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-[#5EEAD4] font-bold font-sans">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Quyết toán thành công ({txReceipt.timestamp})</span>
                </div>
                <div>Tx Hash: {txReceipt.txId}</div>
                <div>Kênh: {txReceipt.corridor}</div>
                <div>
                  Bút toán sổ cái: Burn ${txReceipt.amount.toLocaleString('en-US')} (Gửi) → Mint $
                  {txReceipt.amount.toLocaleString('en-US')} (Nhận)
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-lg bg-black/20 border border-white/10 text-xs text-[#99C7C4]">
                Nhấn &ldquo;Thực hiện quyết toán On-chain 24/7&rdquo; để xem biên lai bút toán Mint/Burn tức thời.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: RWA Tokenization Yield & Settlement Demo */}
      {activeTab === 'rwa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {RWA_ASSETS.map((a) => {
                const active = a.id === rwaId;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setRwaId(a.id);
                      setRwaMinted(false);
                      setRwaRedeemed(false);
                    }}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#006B68] border-[#5EEAD4] text-white'
                        : 'bg-white/[0.05] border-white/15 text-[#C7DFDD] hover:bg-white/10'
                    }`}
                  >
                    <div className="font-display text-xs font-bold">{a.name}</div>
                    <div className="mt-1 font-mono text-xs text-[#F2BE38]">{a.apy}% / năm</div>
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-xl bg-white/[0.06] border border-white/15 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="rwa-capital" className="text-[#C7DFDD] font-semibold">
                    Quy mô đầu tư RWA (USD)
                  </label>
                  <span className="font-mono text-base font-bold text-[#F2BE38] tabular-nums">
                    ${rwaInvestment.toLocaleString('en-US')}
                  </span>
                </div>
                <input
                  id="rwa-capital"
                  type="range"
                  min={10000}
                  max={5000000}
                  step={10000}
                  value={rwaInvestment}
                  onChange={(e) => {
                    setRwaInvestment(Number(e.target.value));
                    setRwaMinted(false);
                    setRwaRedeemed(false);
                  }}
                  className="w-full accent-[#F2BE38] cursor-pointer"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="rwa-days" className="text-[#C7DFDD] font-semibold">
                    Thời gian nắm giữ (Ngày)
                  </label>
                  <span className="font-mono text-sm font-bold text-[#5EEAD4] tabular-nums">
                    {holdingDays} ngày
                  </span>
                </div>
                <input
                  id="rwa-days"
                  type="range"
                  min={30}
                  max={365}
                  step={15}
                  value={holdingDays}
                  onChange={(e) => setHoldingDays(Number(e.target.value))}
                  className="w-full accent-[#5EEAD4] cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setRwaMinted(true);
                  setRwaRedeemed(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Coins className="w-4 h-4" aria-hidden="true" />
                <span>1. Mint Token RWA (KYC Whitelist)</span>
              </button>
              <button
                type="button"
                disabled={!rwaMinted}
                onClick={() => setRwaRedeemed(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] disabled:opacity-40 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                <span>2. Redeem tất toán sang USDC 24/7</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/[0.06] border border-white/15 rounded-xl p-5 space-y-3.5 text-xs">
            <div className="font-mono text-[#5EEAD4] font-semibold">{rwaAsset.standard}</div>
            <div className="font-display text-base font-bold text-white">{rwaAsset.assetClass}</div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-black/25">
                <div className="text-[#99C7C4]">Số Token phát hành</div>
                <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
                  {tokenCount.toLocaleString('en-US')}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-black/25">
                <div className="text-[#99C7C4]">Lợi tức ước tính ({holdingDays}d)</div>
                <div className="mt-1 font-mono text-base font-bold text-[#F2BE38] tabular-nums">
                  +${estimatedYield.toLocaleString('en-US')}
                </div>
              </div>
            </div>
            <div className="space-y-1 text-[#C7DFDD]">
              <div>• <strong>Trả lãi:</strong> {rwaAsset.payoutFreq}</div>
              <div>• <strong>Thanh toán:</strong> {rwaAsset.settlement}</div>
            </div>

            {rwaMinted && (
              <div className="p-3.5 rounded-lg bg-[#006B68]/40 border border-[#5EEAD4]/55 font-mono space-y-1">
                <div className="text-[#5EEAD4] font-bold font-sans flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {rwaRedeemed
                      ? 'Đã Burn Token & trả gốc + lãi về ví USDC tức thời!'
                      : 'Đã xác thực Whitelist KYC & Mint Token RWA thành công!'}
                  </span>
                </div>
                <div>
                  Tổng giá trị nhận: ${(rwaInvestment + estimatedYield).toLocaleString('en-US')} USDC
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Contour Digital L/C (Big4 Vietnam Case Study) */}
      {activeTab === 'contour' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#C7DFDD]">
              Mô phỏng giao dịch Thư tín dụng (L/C) trên mạng liên minh <strong>Contour (R3 Corda)</strong> — nơi <strong>3/4 ngân hàng Big4 Việt Nam</strong> (Vietcombank, BIDV, VietinBank) đã triển khai giao dịch thực tế từ năm 2020.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setContourStep((s) => (s >= 5 ? 1 : s + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#042E2D] bg-[#F2BE38] hover:bg-[#e5ae22] rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{contourStep >= 5 ? 'Chạy lại từ bước 1' : `Ký bước ${contourStep + 1}/5`}</span>
              </button>
              <button
                type="button"
                onClick={() => setContourStep(1)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {CONTOUR_STEPS.map((st, idx) => {
              const stepNum = idx + 1;
              const done = stepNum <= contourStep;
              const current = stepNum === contourStep;
              return (
                <button
                  key={st.actor}
                  type="button"
                  onClick={() => setContourStep(stepNum)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                    current
                      ? 'bg-[#006B68] border-[#F2BE38] text-white'
                      : done
                      ? 'bg-white/10 border-[#5EEAD4]/40 text-white'
                      : 'bg-white/[0.04] border-white/10 text-[#99C7C4] hover:bg-white/[0.08]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[11px] font-bold text-[#F2BE38]">
                        Bước 0{stepNum}
                      </span>
                      {done ? (
                        <FileCheck2 className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
                      ) : (
                        <Building2 className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
                      )}
                    </div>
                    <div className="mt-1.5 font-display text-xs font-bold leading-snug">
                      {st.actor.replace(/^\d+\.\s*/, '')}
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-80">{st.org}</div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] text-[#5EEAD4]">
                    {done ? `Signed ${st.hash}` : 'Chờ ký số'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs sm:text-sm">
            <div>
              <strong className="text-[#F2BE38]">{CONTOUR_STEPS[contourStep - 1].actor}:</strong>{' '}
              <span className="text-[#E2F0EF]">{CONTOUR_STEPS[contourStep - 1].action}</span>
            </div>
            <span className="font-mono text-xs text-[#5EEAD4] whitespace-nowrap shrink-0">
              Truyền thống: 7–10 ngày · Contour: ~24 giờ
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
