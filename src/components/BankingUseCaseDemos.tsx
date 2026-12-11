import { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Coins,
  Leaf,
  QrCode,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface BankingUseCaseDemosProps {
  activeUseCaseId: string;
}

const FX_VND_PER_USDC = 25450;

export default function BankingUseCaseDemos({ activeUseCaseId }: BankingUseCaseDemosProps) {
  // 1. Stablecoin Mint/Burn + Proof of Reserve state
  const [reserveVndBillion, setReserveVndBillion] = useState(500);
  const [circulatingBillion, setCirculatingBillion] = useState(480);
  const [mintDelta, setMintDelta] = useState(20);
  const [stableLog, setStableLog] = useState(
    'Trạng thái kho dự trữ kiểm toán: 100% bảo chứng bằng tiền mặt VND & Trái phiếu Chính phủ.'
  );

  const reserveRatio = ((reserveVndBillion / Math.max(1, circulatingBillion)) * 100).toFixed(1);

  const handleMintStablecoin = () => {
    setReserveVndBillion((r) => r + mintDelta);
    setCirculatingBillion((c) => c + mintDelta);
    setStableLog(
      `Đã nạp +${mintDelta} tỷ VNĐ vào tài khoản phong tỏa ngân hàng và Mint +${mintDelta} tỷ VNDS (Tỷ lệ dự trữ ≥ 100%).`
    );
  };

  const handleBurnStablecoin = () => {
    const burnAmt = Math.min(mintDelta, circulatingBillion - 10);
    if (burnAmt <= 0) return;
    setCirculatingBillion((c) => c - burnAmt);
    setReserveVndBillion((r) => Math.max(circulatingBillion - burnAmt, r - burnAmt));
    setStableLog(
      `Đã Burn vĩnh viễn -${burnAmt} tỷ VNDS on-chain và giải ngân hoàn trả +${burnAmt} tỷ VNĐ về tài khoản khách hàng.`
    );
  };

  // 2. On/Off Ramp state
  const [rampMode, setRampMode] = useState<'on' | 'off'>('on');
  const [rampVndMillion, setRampVndMillion] = useState(100);
  const [complianceChecked, setComplianceChecked] = useState(false);

  const feePct = 0.0025; // 0.25%
  const rawUsdc = (rampVndMillion * 1_000_000) / FX_VND_PER_USDC;
  const netUsdc = rawUsdc * (1 - feePct);
  const netVndMillion = rampVndMillion * (1 - feePct);

  // 3. Payment Gateway & 4. QR Scan-to-Pay state
  const [invoicePreset, setInvoicePreset] = useState<'hotel' | 'export'>('hotel');
  const [autoConvertVnd, setAutoConvertVnd] = useState(true);
  const [qrPaid, setQrPaid] = useState(false);

  const invoiceVnd = invoicePreset === 'hotel' ? 12_500_000 : 127_250_000;
  const invoiceUsdc = (invoiceVnd / FX_VND_PER_USDC).toFixed(2);

  // 5. Asset Tokenization Studio state
  const [assetType, setAssetType] = useState<'bond' | 'realestate'>('bond');
  const [ticketMillionVnd, setTicketMillionVnd] = useState(10);
  const [couponPaid, setCouponPaid] = useState(false);

  const totalAssetBillion = assetType === 'bond' ? 100 : 250;
  const totalTokens = Math.floor((totalAssetBillion * 1000) / ticketMillionVnd);
  const annualYieldPct = assetType === 'bond' ? 7.8 : 6.5;

  // 6. Other Use Cases: eKYC on-Chain & Carbon Credits state
  const [otherSubTab, setOtherSubTab] = useState<'ekyc' | 'carbon'>('ekyc');
  const [didShared, setDidShared] = useState(false);
  const [carbonRetired, setCarbonRetired] = useState(false);

  return (
    <div className="bg-white border border-[#006B68]/35 rounded-xl p-6 lg:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#DAE4E3]">
        <div>
          <span className="font-mono text-xs font-semibold text-[#006B68]">
            Sandbox Minh họa trực tiếp · Bài toán đang chọn
          </span>
          <h4 className="mt-0.5 font-display text-xl font-bold text-[#042E2D]">
            {activeUseCaseId === 'stablecoin' && 'Demo 01: Quản trị Phát hành Stablecoin & Bằng chứng Dự trữ (Proof of Reserve)'}
            {activeUseCaseId === 'on-off-ramp' && 'Demo 02: Cổng Quy đổi On/Off-Ramp tích hợp kiểm soát eKYC / AML & Travel Rule'}
            {activeUseCaseId === 'payment-gateway' && 'Demo 03: Cổng Thanh toán Doanh nghiệp (Payment Gateway) chống biến động tỷ giá'}
            {activeUseCaseId === 'qr-pay' && 'Demo 04: Thanh toán Crypto qua mã QR (Crypto Scan-to-Pay tại quầy)'}
            {activeUseCaseId === 'tokenization' && 'Demo 05: Xưởng Token hóa Tài sản Thực (ERC-3643 Compliance Token)'}
            {activeUseCaseId === 'other' && 'Demo 06: Định danh eKYC on-Chain (NDA DID) & Thị trường Tín chỉ Carbon ESG'}
          </h4>
        </div>
        <span className="text-xs text-[#4A6361]">
          Chọn các thẻ bài toán phía trên để chuyển đổi demo
        </span>
      </div>

      {/* DEMO 1: STABLECOIN */}
      {activeUseCaseId === 'stablecoin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#F4F8F8] border border-[#DAE4E3]">
                <div className="text-xs text-[#4A6361]">Tài sản bảo chứng (VND/TPCP)</div>
                <div className="mt-1 font-mono text-xl font-bold text-[#042E2D] tabular-nums">
                  {reserveVndBillion} tỷ
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F4F8F8] border border-[#DAE4E3]">
                <div className="text-xs text-[#4A6361]">Tổng cung VNDS lưu hành</div>
                <div className="mt-1 font-mono text-xl font-bold text-[#006B68] tabular-nums">
                  {circulatingBillion} tỷ
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#EBF4F4] border border-[#006B68]/30">
                <div className="text-xs text-[#006B68]">Tỷ lệ Dự trữ (PoR)</div>
                <div className="mt-1 font-mono text-xl font-bold text-[#006B68] tabular-nums">
                  {reserveRatio}%
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="mint-amount" className="font-semibold text-[#042E2D]">
                  Khối lượng Mint / Burn mỗi lệnh (tỷ VNĐ)
                </label>
                <span className="font-mono font-bold text-[#006B68]">{mintDelta} tỷ VNĐ</span>
              </div>
              <input
                id="mint-amount"
                type="range"
                min={10}
                max={200}
                step={10}
                value={mintDelta}
                onChange={(e) => setMintDelta(Number(e.target.value))}
                className="w-full accent-[#006B68] cursor-pointer"
              />
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleMintStablecoin}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Coins className="w-4 h-4" aria-hidden="true" />
                  <span>Nhận ký quỹ &amp; Mint +{mintDelta} tỷ VNDS</span>
                </button>
                <button
                  type="button"
                  onClick={handleBurnStablecoin}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#042E2D] bg-[#F1F6F6] hover:bg-[#E2ECEB] border border-[#DAE4E3] rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <span>Redeem &amp; Burn -{mintDelta} tỷ VNDS</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-[#042E2D] text-white space-y-3 text-xs sm:text-sm">
            <div className="font-mono text-xs text-[#F2BE38]">Nhật ký kiểm toán On-chain / Off-chain</div>
            <p className="text-[#D6E8E7] leading-relaxed">{stableLog}</p>
            <div className="pt-3 border-t border-white/15 text-xs text-[#99C7C4]">
              <strong>Nguyên tắc vàng ngân hàng:</strong> Mọi lệnh Mint trên Smart Contract chỉ được ký đa chữ ký (HSM/MPC) sau khi hệ thống Core Banking xác nhận đã phong tỏa đủ 100% tiền pháp định tương ứng.
            </div>
          </div>
        </div>
      )}

      {/* DEMO 2: ON/OFF RAMP */}
      {activeUseCaseId === 'on-off-ramp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-1.5 p-1 bg-[#F1F6F6] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => {
                  setRampMode('on');
                  setComplianceChecked(false);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                  rampMode === 'on' ? 'bg-[#042E2D] text-white' : 'text-[#4A6361]'
                }`}
              >
                On-Ramp: VND → USDC (Mua)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRampMode('off');
                  setComplianceChecked(false);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                  rampMode === 'off' ? 'bg-[#042E2D] text-white' : 'text-[#4A6361]'
                }`}
              >
                Off-Ramp: USDC → VND (Bán)
              </button>
            </div>

            <div className="p-5 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-4">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="ramp-vnd" className="font-semibold text-[#042E2D]">
                  Giá trị giao dịch quy đổi (Triệu VNĐ)
                </label>
                <span className="font-mono text-base font-bold text-[#006B68] tabular-nums">
                  {rampVndMillion.toLocaleString('vi-VN')} triệu VNĐ
                </span>
              </div>
              <input
                id="ramp-vnd"
                type="range"
                min={10}
                max={1000}
                step={10}
                value={rampVndMillion}
                onChange={(e) => {
                  setRampVndMillion(Number(e.target.value));
                  setComplianceChecked(false);
                }}
                className="w-full accent-[#006B68] cursor-pointer"
              />
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white border border-[#DAE4E3]">
                  <div className="text-[#4A6361]">Tỷ giá niêm yết &amp; Phí NHTM</div>
                  <div className="mt-1 font-mono font-semibold text-[#042E2D]">
                    {FX_VND_PER_USDC.toLocaleString('vi-VN')} đ/USDC · Phí 0,25%
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#EBF4F4] border border-[#CFE0DF]">
                  <div className="text-[#006B68]">Thực nhận sau phí</div>
                  <div className="mt-1 font-mono font-bold text-[#042E2D] tabular-nums">
                    {rampMode === 'on'
                      ? `${netUsdc.toLocaleString('en-US', { maximumFractionDigits: 2 })} USDC`
                      : `${netVndMillion.toLocaleString('vi-VN', { maximumFractionDigits: 2 })} triệu VNĐ`}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setComplianceChecked(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer whitespace-nowrap"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                <span>Chạy sàng lọc tuân thủ &amp; Khớp lệnh quy đổi</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-[#042E2D] text-white space-y-3 text-xs">
            <div className="font-mono text-[#F2BE38] font-semibold">
              Cổng kiểm soát tuân thủ Ngân hàng (Compliance Gate)
            </div>
            {[
              ['1. eKYC Định danh VNeID / CCCD', 'Hợp lệ — Tài khoản chính chủ tại NHTM'],
              ['2. KYT Sàng lọc địa chỉ ví (Chainalysis / TRM)', 'Risk Score: 2/100 (An toàn — Không liên quan danh sách trừng phạt)'],
              ['3. FATF Travel Rule (Giao dịch > $1,000)', 'Đã đính kèm dữ liệu định danh người gửi & người nhận mã hóa'],
            ].map(([title, status]) => (
              <div
                key={title}
                className={`p-3 rounded-lg border ${
                  complianceChecked
                    ? 'bg-[#006B68]/45 border-[#5EEAD4]/55'
                    : 'bg-white/[0.06] border-white/10'
                }`}
              >
                <div className="font-semibold text-white">{title}</div>
                <div className="mt-0.5 text-[#C7DFDD]">
                  {complianceChecked ? status : 'Đang chờ kích hoạt kiểm tra...'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DEMO 3 & 4: PAYMENT GATEWAY & QR SCAN-TO-PAY */}
      {(activeUseCaseId === 'payment-gateway' || activeUseCaseId === 'qr-pay') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setInvoicePreset('hotel');
                  setQrPaid(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  invoicePreset === 'hotel'
                    ? 'bg-[#042E2D] text-white border-[#042E2D]'
                    : 'bg-[#F8FAFA] text-[#364F4D] border-[#DAE4E3]'
                }`}
              >
                Hóa đơn du lịch/khách sạn (12,5 triệu VNĐ)
              </button>
              <button
                type="button"
                onClick={() => {
                  setInvoicePreset('export');
                  setQrPaid(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  invoicePreset === 'export'
                    ? 'bg-[#042E2D] text-white border-[#042E2D]'
                    : 'bg-[#F8FAFA] text-[#364F4D] border-[#DAE4E3]'
                }`}
              >
                Hóa đơn xuất khẩu dịch vụ IT (5.000 USDC)
              </button>
            </div>

            <div className="p-5 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#4A6361]">Giá trị đơn hàng</span>
                <strong className="font-mono text-[#042E2D] tabular-nums">
                  {invoiceVnd.toLocaleString('vi-VN')} VNĐ
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4A6361]">Số tiền thanh toán Crypto (USDC)</span>
                <strong className="font-mono text-[#006B68] tabular-nums">{invoiceUsdc} USDC</strong>
              </div>
              <label className="pt-3 border-t border-[#DAE4E3] flex items-center gap-2.5 text-xs text-[#364F4D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoConvertVnd}
                  onChange={(e) => setAutoConvertVnd(e.target.checked)}
                  className="w-4 h-4 accent-[#006B68]"
                />
                <span>
                  Tự động quy đổi tức thời sang VNĐ vào tài khoản doanh nghiệp (loại bỏ rủi ro biến động tỷ giá)
                </span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => setQrPaid(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer whitespace-nowrap"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>Mô phỏng khách hàng quét mã QR thanh toán</span>
            </button>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-[#F4F8F8] border border-[#CFE0DF] flex flex-col items-center text-center space-y-3">
            {/* Crisp illustrative SVG QR pattern */}
            <svg
              viewBox="0 0 120 120"
              className="w-32 h-32 bg-white p-2 rounded-lg border border-[#DAE4E3]"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="28" height="28" fill="#042E2D" />
              <rect x="14" y="14" width="16" height="16" fill="#FFFFFF" />
              <rect x="18" y="18" width="8" height="8" fill="#042E2D" />
              <rect x="84" y="8" width="28" height="28" fill="#042E2D" />
              <rect x="90" y="14" width="16" height="16" fill="#FFFFFF" />
              <rect x="94" y="18" width="8" height="8" fill="#042E2D" />
              <rect x="8" y="84" width="28" height="28" fill="#042E2D" />
              <rect x="14" y="90" width="16" height="16" fill="#FFFFFF" />
              <rect x="18" y="94" width="8" height="8" fill="#042E2D" />
              {[
                [46, 12], [58, 12], [70, 20], [46, 28], [62, 32],
                [14, 48], [28, 52], [48, 48], [62, 52], [76, 48], [94, 52], [104, 46],
                [20, 66], [42, 66], [56, 68], [72, 66], [88, 70], [102, 66],
                [48, 86], [62, 92], [78, 86], [96, 94], [52, 104], [74, 102], [90, 106],
              ].map(([x, y], i) => (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="8"
                  height="8"
                  fill={i % 4 === 0 ? '#006B68' : '#042E2D'}
                />
              ))}
            </svg>
            <div className="font-mono text-xs font-semibold text-[#042E2D]">
              Pay {invoiceUsdc} USDC · Merchant BIDV-QR
            </div>
            {qrPaid ? (
              <div className="w-full p-3 rounded-lg bg-[#042E2D] text-white text-xs space-y-1">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#5EEAD4]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Đã xác nhận giao dịch trong 2,4 giây!</span>
                </div>
                <div className="text-[#C7DFDD]">
                  {autoConvertVnd
                    ? `Đã ghi có tức thời +${invoiceVnd.toLocaleString('vi-VN')} VNĐ vào TK doanh nghiệp.`
                    : `Đã ghi có +${invoiceUsdc} USDC vào ví lưu ký doanh nghiệp.`}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#4A6361]">
                Khách hàng quốc tế quét QR bằng ví Web3; ngân hàng tự động xử lý đối soát &amp; hạch toán VNĐ cho điểm bán.
              </p>
            )}
          </div>
        </div>
      )}

      {/* DEMO 5: ASSET TOKENIZATION STUDIO */}
      {activeUseCaseId === 'tokenization' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setAssetType('bond');
                  setCouponPaid(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  assetType === 'bond'
                    ? 'bg-[#042E2D] text-white border-[#042E2D]'
                    : 'bg-[#F8FAFA] text-[#364F4D] border-[#DAE4E3]'
                }`}
              >
                Trái phiếu Xanh Doanh nghiệp (100 tỷ VNĐ · 7,8%/năm)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAssetType('realestate');
                  setCouponPaid(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  assetType === 'realestate'
                    ? 'bg-[#042E2D] text-white border-[#042E2D]'
                    : 'bg-[#F8FAFA] text-[#364F4D] border-[#DAE4E3]'
                }`}
              >
                BĐS Thương mại cho thuê (250 tỷ VNĐ · 6,5%/năm)
              </button>
            </div>

            <div className="p-5 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3">
              <div className="flex justify-between text-xs">
                <label htmlFor="ticket-size" className="font-semibold text-[#042E2D]">
                  Mệnh giá chia nhỏ mỗi Token (Fractional Ticket)
                </label>
                <span className="font-mono font-bold text-[#006B68]">{ticketMillionVnd} triệu VNĐ / Token</span>
              </div>
              <input
                id="ticket-size"
                type="range"
                min={10}
                max={500}
                step={10}
                value={ticketMillionVnd}
                onChange={(e) => {
                  setTicketMillionVnd(Number(e.target.value));
                  setCouponPaid(false);
                }}
                className="w-full accent-[#006B68] cursor-pointer"
              />
              <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                <div className="p-3 rounded-lg bg-white border border-[#DAE4E3]">
                  <div className="text-[#4A6361]">Tổng lượng Token ERC-3643</div>
                  <div className="mt-1 font-mono text-base font-bold text-[#042E2D] tabular-nums">
                    {totalTokens.toLocaleString('vi-VN')} Token
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white border border-[#DAE4E3]">
                  <div className="text-[#4A6361]">Lãi trả tự động / Token / năm</div>
                  <div className="mt-1 font-mono text-base font-bold text-[#006B68] tabular-nums">
                    {Math.round((ticketMillionVnd * 1_000_000 * annualYieldPct) / 100).toLocaleString('vi-VN')} đ
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCouponPaid(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Chạy Smart Contract trả lãi tự động cho toàn bộ nhà đầu tư</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl bg-[#042E2D] text-white space-y-3 text-xs">
            <div className="font-mono text-[#F2BE38] font-semibold">
              Chuẩn Token chứng khoán tuân thủ (ERC-3643 / T-REX)
            </div>
            <p className="text-[#C7DFDD] leading-relaxed">
              Khác với token tự do, token RWA ngân hàng tích hợp danh sách trắng định danh (On-chain Identity Registry) ngay trong Smart Contract: chỉ nhà đầu tư đã qua eKYC và đủ chuẩn pháp lý mới được nắm giữ hoặc chuyển nhượng.
            </p>
            {couponPaid && (
              <div className="p-3.5 rounded-lg bg-[#006B68]/45 border border-[#5EEAD4]/55 text-[#E2F0EF]">
                <strong className="text-[#5EEAD4]">Hoàn tất phân phối tự động:</strong> Đã chia lãi kỳ hạn tới 100% ví nắm giữ {totalTokens.toLocaleString('vi-VN')} token chỉ trong 1 giao dịch nhóm (batch settlement), tiết kiệm chi phí lưu ký &amp; đối soát thủ công.
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEMO 6: eKYC ON-CHAIN & CARBON CREDITS */}
      {activeUseCaseId === 'other' && (
        <div className="space-y-4">
          <div className="flex items-center gap-1.5 p-1 bg-[#F1F6F6] rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setOtherSubTab('ekyc')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                otherSubTab === 'ekyc' ? 'bg-[#042E2D] text-white' : 'text-[#4A6361]'
              }`}
            >
              eKYC on-Chain (NDA DID)
            </button>
            <button
              type="button"
              onClick={() => setOtherSubTab('carbon')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                otherSubTab === 'carbon' ? 'bg-[#042E2D] text-white' : 'text-[#4A6361]'
              }`}
            >
              Tín chỉ Carbon (ESG Token)
            </button>
          </div>

          {otherSubTab === 'ekyc' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="p-4 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] text-xs space-y-1.5">
                <div className="font-bold text-[#042E2D]">1. Ngân hàng xác thực gốc (VD: BIDV)</div>
                <p className="text-[#4A6361]">
                  Định danh khách hàng 1 lần qua CCCD gắn chip/VNeID, cấp chứng chỉ định danh mã hóa (Verifiable Credential) gắn với <strong>NDA DID</strong>.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDidShared(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Chia sẻ bằng chứng Zero-Knowledge</span>
                </button>
                <span className="font-mono text-[11px] text-[#4A6361]">
                  Không gửi ảnh CCCD thô lên chuỗi
                </span>
              </div>
              <div
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  didShared
                    ? 'bg-[#042E2D] text-white border-[#042E2D]'
                    : 'bg-[#F8FAFA] text-[#4A6361] border-[#DAE4E3]'
                }`}
              >
                <div className="font-bold">2. Định chế tiếp nhận (VCB / TCBS / Sàn TSMH)</div>
                <p className={didShared ? 'text-[#C7DFDD]' : ''}>
                  {didShared
                    ? 'Đã xác minh chữ ký mật mã hợp lệ từ BIDV trong 0,8 giây — mở tài khoản ngay lập tức mà vẫn bảo mật tuyệt đối dữ liệu cá nhân!'
                    : 'Chờ khách hàng phê duyệt chia sẻ bằng chứng định danh DID.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-8 p-4 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] text-xs sm:text-sm text-[#364F4D] space-y-2">
                <div className="font-bold text-[#042E2D]">
                  Vòng đời Tín chỉ Carbon trên Blockchain (Chống bán trùng Double-Counting)
                </div>
                <p>
                  Dự án điện mặt trời miền Trung tạo <strong>1.000 tín chỉ Carbon (1.000 tấn CO₂)</strong> → Cảm biến IoT &amp; đơn vị thẩm định (Verra/Gold Standard) xác nhận → <strong>Mint 1.000 Token V-CARBON</strong> → Doanh nghiệp xuất khẩu sang EU (CBAM) mua và <strong>Retire (Burn vĩnh viễn)</strong> để nhận chứng chỉ bù trừ phát thải bất biến.
                </p>
              </div>
              <div className="md:col-span-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setCarbonRetired((v) => !v)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#006B68] hover:bg-[#005553] rounded-lg cursor-pointer"
                >
                  <Leaf className="w-4 h-4" aria-hidden="true" />
                  <span>{carbonRetired ? 'Đã Burn & Cấp chứng chỉ ESG' : 'Thực hiện Retire (Burn) 1.000 tín chỉ'}</span>
                </button>
                {carbonRetired && (
                  <div className="p-3 rounded-lg bg-[#042E2D] text-[#5EEAD4] font-mono text-[11px]">
                    Status: RETIRED_PERMANENTLY · Không thể bán lại lần 2 · Đạt chuẩn báo cáo ESG/CBAM.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
