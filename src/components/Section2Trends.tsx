import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CheckCircle2, Clock, Play, RotateCcw, Shield, Zap } from 'lucide-react';
import {
  BANKING_CASE_STUDIES,
  GLOBAL_TREND_PILLARS,
  PAYMENT_VOLUME_DATA,
  STABLECOIN_FORECAST_DATA,
  STABLECOIN_RESERVE_MODELS,
  TOKENIZATION_BCG_DATA,
} from '../data/presentationData';
import CaseStudyDemoLab from './CaseStudyDemoLab';

const TOKENIZATION_SERIES = [
  { key: 'otherFinancial', name: 'Tài sản tài chính khác', color: '#22C55E', val2030: '$3.0T' },
  { key: 'homeEquity', name: 'Vốn chủ sở hữu nhà ở (Home equity)', color: '#10B981', val2030: '$3.2T' },
  { key: 'bonds', name: 'Trái phiếu (Bonds)', color: '#047857', val2030: '$0.8T' },
  { key: 'funds', name: 'Quỹ đầu tư (Investment funds)', color: '#064E3B', val2030: '$0.4T' },
  { key: 'otherEquity', name: 'Vốn cổ phần khác', color: '#0EA5E9', val2030: '$2.6T' },
  { key: 'unlistedEquity', name: 'Cổ phiếu chưa niêm yết', color: '#0284C7', val2030: '$0.7T' },
  { key: 'listedEquity', name: 'Cổ phiếu niêm yết', color: '#1E3A8A', val2030: '$0.6T' },
  { key: 'otherTokenizable', name: 'Tài sản khác có thể token hóa', color: '#94A3B8', val2030: '$4.8T' },
];

export default function Section2Trends() {
  // Interactive Citi scenario highlight
  const [citiScenario, setCitiScenario] = useState<'both' | 'base' | 'bull'>('both');

  // Interactive SWIFT vs Stablecoin transfer race
  const [transferRunning, setTransferRunning] = useState(false);
  const [swiftStage, setSwiftStage] = useState(0); // 0..4
  const [stablecoinDone, setStablecoinDone] = useState(false);

  useEffect(() => {
    if (!transferRunning) return;
    const tStable = window.setTimeout(() => {
      setStablecoinDone(true);
    }, 650);

    const interval = window.setInterval(() => {
      setSwiftStage((prev) => {
        if (prev >= 4) {
          window.clearInterval(interval);
          setTransferRunning(false);
          return 4;
        }
        return prev + 1;
      });
    }, 950);

    return () => {
      window.clearTimeout(tStable);
      window.clearInterval(interval);
    };
  }, [transferRunning]);

  const startTransferRace = () => {
    setSwiftStage(0);
    setStablecoinDone(false);
    setTransferRunning(true);
  };

  const resetTransferRace = () => {
    setTransferRunning(false);
    setSwiftStage(0);
    setStablecoinDone(false);
  };

  // Case study category filter
  const [caseFilter, setCaseFilter] = useState<'all' | 'cross-border' | 'digital-banking' | 'rwa'>('all');
  const filteredCases =
    caseFilter === 'all'
      ? BANKING_CASE_STUDIES
      : BANKING_CASE_STUDIES.filter((c) => c.category === caseFilter);

  const visibleCitiData = STABLECOIN_FORECAST_DATA.filter((row) => {
    if (citiScenario === 'base') return row.year !== '2030F (Lạc quan)';
    if (citiScenario === 'bull') return row.year !== '2030F (Cơ sở)';
    return true;
  });

  return (
    <section id="phan-2" className="py-16 lg:py-24 border-b border-[#DAE4E3] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-sm font-semibold text-[#006B68] tracking-wide">
            Phần 02 · Trang 13–20
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#042E2D] tracking-tight">
            Xu hướng công nghệ và ứng dụng Tài sản mã hóa toàn cầu
          </h2>
          <p className="mt-4 text-base text-[#4A6361] leading-relaxed">
            Giai đoạn 2025–2030 đánh dấu sự chuyển dịch mang tính lịch sử: Tài sản mã hóa vượt khỏi vai trò đầu cơ để trở thành cấu phần chính thức của hạ tầng thanh toán và thị trường tài chính toàn cầu.
          </p>
        </div>

        {/* 2.1 Future of Banking 2025–2030 (Page 14) */}
        <div className="bg-[#F7F9F9] border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="pb-6 border-b border-[#DAE4E3]">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Xu hướng công nghệ · Trang 14</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Tương lai ngành Ngân hàng: Các xu hướng công nghệ chủ đạo 2025–2030
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: AI & Agentic AI 3-Level Staircase */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#042E2D]">
                    Trí tuệ Nhân tạo (AI): Tái định hình Ngân hàng
                  </h4>
                  <p className="mt-1 text-sm text-[#4A6361]">
                    Agentic AI dịch chuyển từ phân tích dự đoán sang tự chủ thực thi quyết định tài chính, cùng xu hướng &ldquo;Ngân hàng vô hình&rdquo; nhúng liền mạch vào ứng dụng hàng ngày.
                  </p>
                </div>
                <div className="shrink-0 text-right bg-white border border-[#DAE4E3] rounded-lg px-4 py-2.5">
                  <div className="font-mono text-2xl font-bold text-[#D49B1A] tabular-nums">15%</div>
                  <div className="text-[11px] text-[#4A6361] max-w-[110px] leading-tight">
                    quyết định tài chính do AI tự chủ vào 2030
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    level: 'Cấp 1: Tác vụ',
                    desc: 'AI xử lý các công việc đơn lẻ, hỗ trợ nhân sự như tóm tắt email, tra cứu nghiệp vụ.',
                    width: 'w-full sm:w-[82%]',
                  },
                  {
                    level: 'Cấp 2: Quy trình',
                    desc: 'AI tự động xử lý quy trình đầu cuối (end-to-end) như thẩm định và phê duyệt khoản vay.',
                    width: 'w-full sm:w-[91%]',
                  },
                  {
                    level: 'Cấp 3: Mô hình Kinh doanh',
                    desc: 'Hình thành Ngân hàng Tự chủ (Autonomous Bank) hoàn toàn, tích hợp liền mạch trong hệ sinh thái phi tài chính.',
                    width: 'w-full',
                  },
                ].map((step, idx) => (
                  <div
                    key={step.level}
                    className={`${step.width} p-4 rounded-xl border ${
                      idx === 2
                        ? 'bg-[#042E2D] text-white border-[#042E2D]'
                        : 'bg-white text-[#0F2423] border-[#DAE4E3]'
                    }`}
                  >
                    <div
                      className={`font-display text-sm font-bold ${
                        idx === 2 ? 'text-[#F2BE38]' : 'text-[#006B68]'
                      }`}
                    >
                      {step.level}
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                        idx === 2 ? 'text-[#C7DFDD]' : 'text-[#4A6361]'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 3 Breakthroughs in Services & Security */}
            <div className="lg:col-span-6 space-y-4">
              <h4 className="font-display text-lg font-bold text-[#042E2D]">
                3 đột phá về Dịch vụ &amp; Bảo mật
              </h4>
              <div className="grid grid-cols-1 gap-4">
                {[
                  {
                    num: '01',
                    title: 'Thanh toán Xuyên biên giới Tức thời',
                    desc: 'Stablecoin và tiền có thể lập trình (programmable money) cho phép giao dịch xuyên biên giới 24/7 với chi phí cực thấp.',
                  },
                  {
                    num: '02',
                    title: 'Mã hóa Tài sản Thực (RWA)',
                    desc: 'Chuyển đổi tài sản thực như bất động sản, trái phiếu, quỹ tiền tệ thành token kỹ thuật số có khả năng giao dịch phân mảnh và minh bạch.',
                  },
                  {
                    num: '03',
                    title: 'Mật mã Hậu Lượng Tử (PQC)',
                    desc: 'Công nghệ mã hóa thế hệ mới (Post-Quantum Cryptography) bảo vệ hạ tầng ngân hàng và chuỗi khối chống lại các cuộc tấn công từ máy tính lượng tử.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="p-5 rounded-xl bg-white border border-[#DAE4E3] flex items-start gap-4"
                  >
                    <span className="font-mono text-base font-bold text-[#D49B1A] shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h5 className="font-display text-base font-bold text-[#042E2D]">
                        {item.title}
                      </h5>
                      <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2.2 Stablecoin Interactive Data Charts (Page 15) */}
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs text-[#006B68] font-semibold">Dữ liệu thị trường · Trang 15</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Xu hướng TSMH – Bùng nổ thanh toán và tăng trưởng Stablecoin đến 2030
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Stablecoin vs Visa vs Mastercard */}
            <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[#042E2D]">
                    Lượng giao dịch thanh toán hàng năm (2018–2024)
                  </h4>
                  <span className="font-mono text-xs text-[#4A6361] shrink-0">Đơn vị: Nghìn tỷ USD</span>
                </div>
                <p className="mt-1 text-xs text-[#4A6361]">
                  Năm 2024, Stablecoin đạt <strong className="text-[#006B68]">$18,4T</strong> (tăng từ $3,2B năm 2018), chính thức vượt qua <strong className="text-[#0284C7]">Visa ($15,7T)</strong> và <strong className="text-[#DC2626]">Mastercard ($9,8T)</strong>.
                </p>
              </div>

              <div className="mt-6 h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <LineChart data={PAYMENT_VOLUME_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DAE4E3" />
                    <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#4A6361' }} />
                    <YAxis
                      tick={{ fontSize: 12, fill: '#4A6361' }}
                      tickFormatter={(v) => `$${v}T`}
                      domain={[0, 20]}
                    />
                    <Tooltip
                      formatter={(value: unknown, name: unknown) => [
                        `$${Number(value).toFixed(2)}T`,
                        String(name),
                      ]}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#DAE4E3',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="stablecoin"
                      name="Stablecoin"
                      stroke="#006B68"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#006B68' }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="visa"
                      name="Visa"
                      stroke="#0284C7"
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="mastercard"
                      name="Mastercard"
                      stroke="#DC2626"
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <p className="mt-4 pt-3 border-t border-[#DAE4E3] text-[11px] text-[#4A6361]">
                Nguồn: Visual Capitalist · Artemis Analytics, Token Terminal, Visa, Mastercard.
              </p>
            </div>

            {/* Chart 2: Citi Stablecoin Growth to 2030 */}
            <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[#042E2D]">
                    Dự báo quy mô vốn hóa Stablecoin tới 2030 (Citi)
                  </h4>
                  <div className="flex items-center gap-1 p-1 bg-white border border-[#DAE4E3] rounded-lg self-start">
                    {[
                      { id: 'both' as const, label: 'Cả 2 kịch bản' },
                      { id: 'base' as const, label: 'Cơ sở ($1,9T)' },
                      { id: 'bull' as const, label: 'Lạc quan ($4T)' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setCitiScenario(s.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          citiScenario === s.id
                            ? 'bg-[#042E2D] text-white'
                            : 'text-[#4A6361] hover:text-[#042E2D]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-[#4A6361]">
                  Citi Global Insights dự báo quy mô thị trường Stablecoin tăng <strong>6,7 lần</strong> ở kịch bản cơ sở ($1,9T) và <strong>14,2 lần</strong> ở kịch bản lạc quan ($4T) so với mốc $282B năm 2025.
                </p>
              </div>

              <div className="mt-5 h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={visibleCitiData} margin={{ top: 10, right: 12, left: 0, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DAE4E3" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#4A6361' }} />
                    <YAxis
                      tick={{ fontSize: 11, fill: '#4A6361' }}
                      tickFormatter={(v) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}T` : `$${v}B`)}
                    />
                    <Tooltip
                      formatter={(value: unknown, name: unknown) => [
                        `$${Number(value).toLocaleString('vi-VN')}B`,
                        String(name),
                      ]}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#DAE4E3',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar
                      dataKey="cashShift"
                      stackId="a"
                      name="Dịch chuyển tiền mặt & tiền gửi"
                      fill="#006B68"
                    />
                    <Bar
                      dataKey="liquidity"
                      stackId="a"
                      name="Thay thế công cụ thanh khoản ngắn hạn"
                      fill="#0284C7"
                    />
                    <Bar
                      dataKey="cryptoBackbone"
                      stackId="a"
                      name="Xương sống hệ sinh thái tài sản số"
                      fill="#D49B1A"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="mt-4 pt-3 border-t border-[#DAE4E3] text-[11px] text-[#4A6361]">
                Nguồn: Citi Global Insights · Visual Capitalist (2030F Cơ sở: $648B + $518B + $702B ≈ $1,9T; Lạc quan: $1,6T + $1,3T + $1,1T = $4T).
              </p>
            </div>
          </div>

          {/* Expert Stablecoin Reserve Models & Organic Volume Note */}
          <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 border-b border-[#DAE4E3]">
              <div>
                <div className="font-mono text-xs font-semibold text-[#006B68]">
                  Phân tích chuyên sâu · Quản trị rủi ro Stablecoin
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                  4 cơ chế bảo chứng Stablecoin và lưu ý khi đọc số liệu giao dịch
                </h4>
              </div>
              <span className="text-xs text-[#4A6361]">
                Lưu ý: Tổng khối lượng on-chain ($18,4T) bao gồm cả giao dịch tự động/arbitrage
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {STABLECOIN_RESERVE_MODELS.map((model) => (
                <div key={model.type} className="p-4 rounded-xl bg-white border border-[#DAE4E3] space-y-2">
                  <div className="font-display text-sm font-bold text-[#042E2D]">{model.type}</div>
                  <div className="font-mono text-[11px] text-[#006B68] font-semibold">
                    Tiêu biểu: {model.examples}
                  </div>
                  <p className="text-xs text-[#364F4D] leading-relaxed">
                    <strong>Bảo chứng:</strong> {model.collateral}
                  </p>
                  <p className="text-xs text-[#4A6361] leading-relaxed pt-1 border-t border-[#EBF0F0]">
                    <strong>Rủi ro:</strong> {model.riskProfile}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2.3 Asset Tokenization BCG & ADDX Chart (Page 16) */}
        <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[#006B68] font-semibold">Token hóa tài sản thực (RWA) · Trang 16</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Dự báo quy mô Tokenization đạt 16,1 nghìn tỷ USD (10% GDP toàn cầu) vào 2030
              </h3>
              <p className="mt-1.5 text-sm text-[#4A6361]">
                Theo báo cáo BCG &amp; ADDX, thị trường tài sản được token hóa tăng trưởng từ $0,31T (0,4% GDP năm 2022) lên $16,1T vào năm 2030. Di chuột lên từng năm để xem cơ cấu chi tiết 8 nhóm tài sản.
              </p>
            </div>
            <div className="text-left lg:text-right shrink-0">
              <div className="font-mono text-3xl font-bold text-[#006B68] tabular-nums">$16,1T</div>
              <div className="text-xs text-[#4A6361]">10,0% GDP toàn cầu (2030)</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={TOKENIZATION_BCG_DATA} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DAE4E3" />
                  <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#4A6361' }} />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#4A6361' }}
                    tickFormatter={(v) => `$${v}T`}
                    domain={[0, 17]}
                  />
                  <Tooltip
                    formatter={(value: unknown, name: unknown) => [`$${Number(value).toFixed(2)}T`, String(name)]}
                    labelFormatter={(label) => {
                      const row = TOKENIZATION_BCG_DATA.find((d) => d.year === label);
                      return `Năm ${label} — Tổng: $${row?.total}T (${row?.gdpPct}% GDP toàn cầu)`;
                    }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#DAE4E3',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  {TOKENIZATION_SERIES.map((s, idx) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      stackId="rwa"
                      name={s.name}
                      fill={s.color}
                      radius={idx === TOKENIZATION_SERIES.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* 2030 Breakdown Legend Table */}
            <div className="lg:col-span-4 bg-white border border-[#DAE4E3] rounded-xl p-5">
              <div className="text-xs font-semibold text-[#042E2D] pb-3 border-b border-[#EBF0F0] flex justify-between">
                <span>Cơ cấu dự báo năm 2030</span>
                <span className="font-mono text-[#006B68]">Tổng $16.1T</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[...TOKENIZATION_SERIES].reverse().map((s) => (
                  <div key={s.key} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="text-[#364F4D] truncate">{s.name}</span>
                    </div>
                    <span className="font-mono font-semibold text-[#042E2D] tabular-nums shrink-0">
                      {s.val2030}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[#EBF0F0] text-[11px] text-[#4A6361]">
                Nguồn: BCG, ADDX · Tỷ trọng % GDP toàn cầu tăng từ 0.4% (2022) → 4.0% (2026) → 10.0% (2030).
              </div>
            </div>
          </div>
        </div>

        {/* 2.4 Global Policy & Trends to 2026 + Institutional Adoption (Pages 17–18) */}
        <div className="space-y-8">
          <div>
            <p className="font-mono text-xs text-[#006B68] font-semibold">Bối cảnh quốc tế · Trang 17–18</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Chính sách quốc gia, định chế tài chính lớn và xu hướng đến 2026
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GLOBAL_TREND_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6">
                <div className="font-mono text-xs font-semibold text-[#D49B1A]">0{idx + 1}</div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                  {pillar.title}
                </h4>
                <ul className="mt-4 space-y-3 text-sm text-[#364F4D] leading-relaxed">
                  {pillar.items.map((item) => (
                    <li key={item.lead}>
                      <strong className="font-semibold text-[#042E2D]">{item.lead}</strong>{' '}
                      {item.body}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Institutional Adoption Dark Showcase Banner (Page 18) */}
          <div className="bg-[#042E2D] text-white rounded-xl p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Sự tham gia của các định chế tài chính lớn thúc đẩy quy mô thị trường tài sản số dự kiến đạt 16.000 tỷ USD vào 2030
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                  <div>
                    <div className="font-mono text-3xl sm:text-4xl font-bold text-[#5EEAD4] tabular-nums">
                      94%
                    </div>
                    <p className="mt-1.5 text-xs text-[#C7DFDD] leading-relaxed">
                      Tổ chức đầu tư tin tưởng vào giá trị dài hạn của blockchain và tài sản số.
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-3xl sm:text-4xl font-bold text-[#5EEAD4] tabular-nums">
                      75%
                    </div>
                    <p className="mt-1.5 text-xs text-[#C7DFDD] leading-relaxed">
                      Định chế tài chính đang có kế hoạch khám phá dịch vụ tài sản số.
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-3xl sm:text-4xl font-bold text-[#F2BE38] tabular-nums">
                      16.000 tỷ
                    </div>
                    <p className="mt-1.5 text-xs text-[#C7DFDD] leading-relaxed">
                      USD quy mô cơ hội kinh doanh từ tài sản được token hóa (RWA) vào 2030 (BCG).
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.06] border border-white/15">
                  <div className="text-xs font-mono text-[#F2BE38]">Tiên phong Thanh toán số</div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-sm font-display font-bold text-white">
                    <span>VISA</span>
                    <span>Mastercard</span>
                    <span>PayPal</span>
                    <span>Stripe</span>
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-white/[0.06] border border-white/15">
                  <div className="text-xs font-mono text-[#5EEAD4]">Tiên phong Token hóa Quỹ &amp; Tài sản</div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-sm font-display font-bold text-white">
                    <span>BlackRock</span>
                    <span>Franklin Templeton</span>
                    <span>Citi</span>
                    <span>Société Générale</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-white/15 text-xs sm:text-sm text-[#B8D4D2]">
              <strong className="text-[#F2BE38]">Nhận định tổng hợp đến 2026:</strong> Tài sản mã hóa đã dịch chuyển từ tài sản đầu cơ sang cấu phần chính thức của hệ thống tài chính toàn cầu, được định hình bởi luật định, hạ tầng thanh toán đại chúng và sự tham gia chiến lược của các quốc gia.
            </p>
          </div>
        </div>

        {/* 2.5 Interactive SWIFT vs Stablecoin Cross-Border Payment Simulator (Page 19) */}
        <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">So sánh hạ tầng thanh toán · Trang 19</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Thanh toán xuyên biên giới: Mạng SWIFT truyền thống vs Stablecoin
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={startTransferRace}
                disabled={transferRunning}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Chạy so sánh chuyển tiền</span>
              </button>
              <button
                type="button"
                onClick={resetTransferRace}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#042E2D] bg-white border border-[#DAE4E3] hover:bg-[#F1F6F6] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              {/* Lane 1: Traditional SWIFT */}
              <div className="bg-white border border-[#DAE4E3] rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display text-sm font-bold text-[#042E2D]">
                    Mạng lưới SWIFT truyền thống
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[#B45309] font-semibold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>2–5 ngày làm việc · Nhiều trung gian · Chi phí cao</span>
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    '1. Ngân hàng gửi',
                    '2. NH đại lý (địa phương)',
                    '3. NH đại lý (quốc tế)',
                    '4. Ngân hàng nhận',
                  ].map((hop, idx) => {
                    const reached = swiftStage > idx;
                    const active = swiftStage === idx + 1 && transferRunning;
                    return (
                      <div
                        key={hop}
                        className={`p-3 rounded-lg border text-xs font-medium transition-colors ${
                          reached
                            ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#78350F]'
                            : active
                            ? 'bg-[#FFFBEB] border-[#D97706] text-[#92400E]'
                            : 'bg-[#F8FAFA] border-[#DAE4E3] text-[#4A6361]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span>{hop}</span>
                          {idx < 3 && <ArrowRight className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lane 2: Stablecoin P2P */}
              <div className="bg-[#042E2D] text-white rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display text-sm font-bold text-white">
                    Thanh toán trực tiếp qua Stablecoin (Blockchain)
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[#5EEAD4] font-semibold">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Giây / Phút · P2P trực tiếp · 24/7</span>
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold shrink-0">
                    Ví Người gửi (Sender)
                  </div>
                  <div className="flex-1 h-2 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-[#F2BE38] transition-[width] duration-500 ease-out ${
                        stablecoinDone ? 'w-full' : transferRunning ? 'w-1/2' : 'w-0'
                      }`}
                    />
                  </div>
                  <div
                    className={`px-4 py-3 rounded-lg border text-xs font-semibold shrink-0 transition-colors ${
                      stablecoinDone
                        ? 'bg-[#F2BE38] text-[#042E2D] border-[#F2BE38]'
                        : 'bg-white/10 text-white border-white/20'
                    }`}
                  >
                    {stablecoinDone ? (
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Đã nhận (3 giây)
                      </span>
                    ) : (
                      'Ví Người nhận (Recipient)'
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Growth & Regulatory Drivers */}
            <div className="lg:col-span-4 bg-white border border-[#DAE4E3] rounded-xl p-5 space-y-4">
              <div>
                <div className="text-xs font-mono font-semibold text-[#006B68]">Động lực Tăng trưởng</div>
                <p className="mt-1.5 text-sm text-[#364F4D] leading-relaxed">
                  Quy mô vốn hóa dự phóng tăng từ <strong>~273 tỷ USD (2025)</strong> lên{' '}
                  <strong className="text-[#042E2D]">1.600 – 3.700 tỷ USD</strong> vào năm 2030.
                </p>
              </div>
              <div className="pt-4 border-t border-[#EBF0F0]">
                <div className="text-xs font-mono font-semibold text-[#006B68]">Động lực Pháp lý</div>
                <ul className="mt-2 space-y-2 text-sm text-[#364F4D]">
                  <li>
                    <strong className="text-[#042E2D]">Mỹ:</strong> Đạo luật GENIUS Act thiết lập nền tảng pháp lý chính thức cho stablecoin.
                  </li>
                  <li>
                    <strong className="text-[#042E2D]">Hồng Kông:</strong> HKMA ban hành khung pháp lý toàn diện từ 1/8/2025.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 2.6 Banking Case Studies (Page 20) */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Thực tiễn toàn cầu · Trang 20</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Case Study điển hình trong Tài chính, Ngân hàng
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1F6F6] rounded-lg self-start">
              {[
                { id: 'all' as const, label: 'Tất cả (9)' },
                { id: 'cross-border' as const, label: 'Chuyển tiền xuyên biên giới' },
                { id: 'digital-banking' as const, label: 'Thanh toán & Ngân hàng số' },
                { id: 'rwa' as const, label: 'RWA & Trái phiếu số' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCaseFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    caseFilter === tab.id
                      ? 'bg-[#042E2D] text-white'
                      : 'text-[#4A6361] hover:text-[#042E2D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCases.map((item) => (
              <div
                key={item.institution}
                className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-medium text-[#006B68]">{item.categoryLabel}</div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-[#042E2D]">
                    {item.institution}
                  </h4>
                  <div className="mt-2 font-mono text-xs font-semibold text-[#B88414]">
                    {item.highlight}
                  </div>
                  <ul className="mt-3.5 space-y-2 text-xs sm:text-sm text-[#364F4D] leading-relaxed">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#006B68] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expert Technical & VN Bank Takeaway Footer */}
                <div className="mt-4 pt-4 border-t border-[#DAE4E3] space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-[#042E2D]">Kiến trúc: </span>
                    <span className="text-[#4A6361]">{item.techStack}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#042E2D]">Hiệu năng: </span>
                    <span className="text-[#4A6361]">{item.settlementSpeed}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#E2ECEB] text-[#006B68]">
                    <strong>Gợi ý cho NHTM VN:</strong> {item.vnBankTakeaway}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#EBF4F4] border border-[#CFE0DF] flex items-start gap-3 text-sm text-[#042E2D]">
            <Shield className="w-5 h-5 text-[#006B68] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Tổng hợp đến 2026 (McKinsey &amp; Co dự báo RWA đạt ~2 nghìn tỷ USD vào 2030):</strong> Blockchain đã chuyển mình từ thử nghiệm sang hạ tầng thực tế của các định chế tài chính toàn cầu, giúp xử lý giao dịch tức thời 24/7 (&lt;10 giây), giảm <strong>40–70% chi phí</strong> và giải phóng nguồn vốn lưu động.
            </p>
          </div>

          {/* Live Interactive Case Study Demo Lab */}
          <CaseStudyDemoLab />
        </div>
      </div>
    </section>
  );
}
