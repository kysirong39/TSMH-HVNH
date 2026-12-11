import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  BANKING_USE_CASES,
  INFRASTRUCTURE_LAYERS,
  RECOMMENDATIONS,
} from '../data/presentationData';
import BankingUseCaseDemos from './BankingUseCaseDemos';

export default function Section4Banking() {
  const [selectedLayerLevel, setSelectedLayerLevel] = useState<number>(3);
  const selectedLayer =
    INFRASTRUCTURE_LAYERS.find((l) => l.level === selectedLayerLevel) ?? INFRASTRUCTURE_LAYERS[1];

  const [activeUseCaseId, setActiveUseCaseId] = useState<string>(BANKING_USE_CASES[0].id);

  return (
    <section id="phan-4" className="py-16 lg:py-24 border-b border-[#DAE4E3] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-sm font-semibold text-[#006B68] tracking-wide">
            Phần 04 · Trang 27–31
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#042E2D] tracking-tight">
            TSMH – Cơ hội, thách thức và chiến lược ứng dụng cho Ngân hàng Việt Nam
          </h2>
          <p className="mt-4 text-base text-[#4A6361] leading-relaxed">
            Xác định đúng phân lớp giá trị trong hạ tầng tài sản mã hóa, đánh giá thực chất năng lực sẵn có và lựa chọn lộ trình triển khai thận trọng giúp ngân hàng thương mại Việt Nam nắm bắt làn sóng chuyển đổi số an toàn.
          </p>
        </div>

        {/* 4.1 Interactive 4-Layer Blockchain Infrastructure Pyramid (Page 28) */}
        <div className="bg-[#F7F9F9] border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Phân lớp kiến trúc · Trang 28</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Phân lớp hạ tầng Blockchain &amp; TSMH và vai trò của Ngân hàng
              </h3>
            </div>
            <span className="text-xs font-medium text-[#006B68]">
              Chọn từng tầng (Layer 1–4) để xem vai trò NHTM
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive 4-Tier Pyramid Stack */}
            <div className="lg:col-span-6 flex flex-col items-center space-y-2.5">
              {INFRASTRUCTURE_LAYERS.map((layer) => {
                const isSelected = layer.level === selectedLayerLevel;
                const widthClass =
                  layer.level === 4
                    ? 'w-[62%]'
                    : layer.level === 3
                    ? 'w-[76%]'
                    : layer.level === 2
                    ? 'w-[88%]'
                    : 'w-full';
                return (
                  <button
                    key={layer.level}
                    type="button"
                    onClick={() => setSelectedLayerLevel(layer.level)}
                    className={`${widthClass} text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#042E2D] text-white border-[#042E2D] shadow-sm scale-[1.01]'
                        : layer.focus
                        ? 'bg-white text-[#042E2D] border-[#006B68]/40 hover:border-[#006B68]'
                        : 'bg-white text-[#364F4D] border-[#DAE4E3] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected
                            ? 'text-[#F2BE38]'
                            : layer.focus
                            ? 'text-[#006B68]'
                            : 'text-[#4A6361]'
                        }`}
                      >
                        LAYER {layer.level} {layer.focus ? '· TRỌNG ĐIỂM NHTM' : ''}
                      </span>
                      <Layers
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-[#5EEAD4]' : 'text-[#94A3B8]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 font-display text-sm sm:text-base font-bold leading-snug">
                      {layer.name.replace(`Layer ${layer.level}: `, '')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Layer Detailed Inspector */}
            <div className="lg:col-span-6 bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-7 space-y-5">
              <div className="pb-4 border-b border-[#EBF0F0]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#D49B1A]">
                    Phân tích chi tiết Layer {selectedLayer.level}
                  </span>
                  {selectedLayer.focus && (
                    <span className="font-mono text-xs font-semibold text-[#006B68]">
                      Tầng trọng điểm của Ngân hàng
                    </span>
                  )}
                </div>
                <h4 className="mt-1.5 font-display text-xl font-bold text-[#042E2D]">
                  {selectedLayer.name}
                </h4>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#4A6361]">
                  Thành phần công nghệ &amp; dịch vụ
                </div>
                <p className="mt-1.5 text-sm sm:text-base text-[#0F2423] leading-relaxed">
                  {selectedLayer.techStack}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#EBF4F4] border border-[#CFE0DF]">
                <div className="text-xs font-mono font-semibold text-[#006B68]">
                  Vai trò của Ngân hàng Thương mại (NHTM)
                </div>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#042E2D] leading-relaxed">
                  {selectedLayer.bankRole}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4.2 4-Quadrant Strategic Matrix (Page 29) */}
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs text-[#006B68] font-semibold">Phân tích chiến lược · Trang 29</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Cơ hội, Thách thức, Năng lực sẵn có và Yêu cầu chuẩn bị
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Opportunities */}
            <div className="bg-[#F4F9F9] border border-[#CFE0DF] rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DAE4E3]">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Cơ hội (Opportunities)
                </h4>
                <TrendingUp className="w-5 h-5 text-[#006B68]" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#364F4D] leading-relaxed">
                <li>• Mở rộng nguồn thu mới (Phí lưu ký, thanh toán, quy đổi On/Off-ramp).</li>
                <li>• Khai thác tệp <strong className="text-[#042E2D]">21 triệu khách hàng &ldquo;Digital Natives&rdquo;</strong>.</li>
                <li>• Tối ưu hóa thanh khoản và tốc độ thanh toán xuyên biên giới.</li>
              </ul>
            </div>

            {/* Challenges */}
            <div className="bg-[#FDF8F6] border border-[#EED9D2] rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EED9D2]">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Thách thức (Challenges)
                </h4>
                <AlertCircle className="w-5 h-5 text-[#9A3412]" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#364F4D] leading-relaxed">
                <li>• Rào cản tuân thủ nghiêm ngặt (<strong className="text-[#042E2D]">KYC/AML, FATF Travel Rule</strong>).</li>
                <li>• Yêu cầu trích lập dự phòng rủi ro và an toàn vốn theo chuẩn <strong className="text-[#042E2D]">Basel III</strong>.</li>
              </ul>
            </div>

            {/* Strengths */}
            <div className="bg-[#F8FAFA] border border-[#DAE4E3] rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DAE4E3]">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Năng lực Sẵn có của NHTM (Strengths)
                </h4>
                <ShieldCheck className="w-5 h-5 text-[#006B68]" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#364F4D] leading-relaxed">
                <li>• Hệ sinh thái số toàn diện (<strong className="text-[#042E2D]">eKYC, Open API, Nền tảng Tài trợ Thương mại</strong>).</li>
                <li>• Sự tín nhiệm tuyệt đối từ công chúng và quy trình quản trị rủi ro chuẩn mực.</li>
              </ul>
            </div>

            {/* Prerequisites */}
            <div className="bg-[#FBF9F2] border border-[#E6D6AC] rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E6D6AC]">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Yêu cầu Chuẩn bị (Prerequisites)
                </h4>
                <ClipboardCheck className="w-5 h-5 text-[#B88414]" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#364F4D] leading-relaxed">
                <li>• Nâng cấp hạ tầng bảo mật lưu ký khóa mật mã (<strong className="text-[#042E2D]">KMS/HSM</strong>).</li>
                <li>• Tích hợp hệ thống đối soát giao dịch song song <strong className="text-[#042E2D]">On-chain và Off-chain</strong>.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4.3 Six Core Blockchain Use Cases for Banks (Page 30) */}
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs text-[#006B68] font-semibold">Danh mục bài toán · Trang 30</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Tổng hợp 6 bài toán ứng dụng Blockchain cho Ngân hàng
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BANKING_USE_CASES.map((uc, idx) => {
              const isSelected = uc.id === activeUseCaseId;
              return (
                <button
                  key={uc.id}
                  type="button"
                  onClick={() => setActiveUseCaseId(uc.id)}
                  className={`text-left rounded-xl border p-6 transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#042E2D] text-white border-[#042E2D]'
                      : 'bg-[#F8FAFA] text-[#0F2423] border-[#DAE4E3] hover:border-[#006B68]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-[#F2BE38]' : 'text-[#006B68]'
                      }`}
                    >
                      Bài toán 0{idx + 1}
                    </span>
                    <h4 className="mt-1.5 font-display text-lg font-bold">{uc.title}</h4>
                    <p
                      className={`mt-1.5 text-xs ${
                        isSelected ? 'text-[#99C7C4]' : 'text-[#4A6361]'
                      }`}
                    >
                      {uc.summary}
                    </p>
                    <ul
                      className={`mt-4 space-y-2 text-xs sm:text-sm leading-relaxed ${
                        isSelected ? 'text-[#D6E8E7]' : 'text-[#364F4D]'
                      }`}
                    >
                      {uc.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isSelected ? 'text-[#5EEAD4]' : 'text-[#006B68]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Interactive Sandbox for the Selected Banking Use Case */}
          <BankingUseCaseDemos activeUseCaseId={activeUseCaseId} />
        </div>

        {/* 4.4 Final Recommendations: Thận trọng & Từng bước (Page 31) */}
        <div className="bg-[#042E2D] text-white rounded-xl p-6 lg:p-10 space-y-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2BE38] font-semibold">Tổng kết khuyến nghị · Trang 31</p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Định hướng hành động: Thận trọng &amp; Từng bước
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {RECOMMENDATIONS.map((rec) => (
              <div
                key={rec.num}
                className="p-6 rounded-xl bg-white/[0.06] border border-white/15 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-2xl font-bold text-[#F2BE38] tabular-nums">
                    {rec.num}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-white">{rec.title}</h4>
                  <p className="mt-3 text-sm text-[#C7DFDD] leading-relaxed">{rec.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 text-sm sm:text-base text-[#E2F0EF] leading-relaxed">
            <strong className="text-[#F2BE38]">Thông điệp kết luận:</strong> Tài sản mã hóa là lĩnh vực mới cần tiếp cận thận trọng và tuân thủ nghiêm ngặt. Đây là cơ hội vàng để các định chế tài chính chuẩn bị vững chắc về công nghệ, bảo mật và quy trình khi hành lang pháp lý ngày càng rõ ràng hơn.
          </div>
        </div>
      </div>
    </section>
  );
}
