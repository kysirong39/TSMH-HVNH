import { useState } from 'react';
import { Building2, CheckCircle2, Landmark, Scale, ShieldAlert, Users } from 'lucide-react';
import {
  NQ05_ACTORS,
  NQ05_COMPLIANCE_PILLARS,
  VIETNAM_ADOPTION,
  VIETNAM_POLICY_MILESTONES,
} from '../data/presentationData';

export default function Section3Vietnam() {
  const [selectedActorId, setSelectedActorId] = useState(NQ05_ACTORS[1].id);
  const selectedActor = NQ05_ACTORS.find((a) => a.id === selectedActorId) ?? NQ05_ACTORS[0];

  return (
    <section id="phan-3" className="py-16 lg:py-24 border-b border-[#DAE4E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-sm font-semibold text-[#006B68] tracking-wide">
            Phần 03 · Trang 21–26
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#042E2D] tracking-tight">
            Hiện trạng ứng dụng và khung pháp lý tại Việt Nam
          </h2>
          <p className="mt-4 text-base text-[#4A6361] leading-relaxed">
            Việt Nam sở hữu một trong những thị trường tài sản mã hóa sôi động nhất thế giới, đồng thời chính thức hoàn thiện bước ngoặt pháp lý trong năm 2025 với Luật Công nghiệp công nghệ số và Nghị quyết 05/2025/NQ-CP.
          </p>
        </div>

        {/* 3.1 Current Blockchain Adoption in Vietnam (Page 22) */}
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs text-[#006B68] font-semibold">Thực tiễn triển khai · Trang 22</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Hiện trạng ứng dụng Blockchain tại Việt Nam
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {VIETNAM_ADOPTION.map((group, idx) => (
              <div
                key={group.pillar}
                className="bg-white border border-[#DAE4E3] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#D49B1A]">0{idx + 1}</div>
                  <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D] pb-4 border-b border-[#EBF0F0]">
                    {group.pillar}
                  </h4>
                  <div className="mt-4 space-y-4">
                    {group.items.map((item) => (
                      <div key={item.name}>
                        <div className="text-sm font-bold text-[#006B68]">{item.name}</div>
                        <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#DAE4E3] text-sm text-[#0F2423]">
            <strong className="text-[#006B68]">Tổng hợp hiện trạng:</strong> Hệ sinh thái blockchain Việt Nam phát triển toàn diện từ hạ tầng liên ngân hàng, giải pháp chứng khoán/ngân quỹ, đầu tư hạ tầng quy mô lớn (<strong>200–500 triệu USD</strong>) đến thu hút cam kết của các định chế quốc tế.
          </div>
        </div>

        {/* 3.2 Vietnam TSMH Market Scale (Page 23) */}
        <div className="bg-[#042E2D] text-white rounded-xl p-6 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <p className="font-mono text-xs text-[#F2BE38] font-semibold">Quy mô thị trường · Trang 23</p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                Hiện trạng thị trường Tài sản mã hóa tại Việt Nam
              </h3>
            </div>
            <span className="text-xs font-mono text-[#99C7C4]">
              Xếp hạng nhóm dẫn đầu toàn cầu
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white/[0.06] border border-white/15">
              <div className="text-xs text-[#99C7C4]">Hiện trạng sở hữu</div>
              <div className="mt-2 font-mono text-4xl font-bold text-[#5EEAD4] tabular-nums">
                &lt;13%
              </div>
              <div className="mt-2 text-sm font-semibold text-white">
                Tỷ lệ dân số sở hữu TSMH
              </div>
              <div className="mt-1 text-xs text-[#F2BE38]">Top 3 toàn cầu</div>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.06] border border-white/15">
              <div className="text-xs text-[#99C7C4]">Quy mô Người dùng</div>
              <div className="mt-2 font-mono text-4xl font-bold text-[#5EEAD4] tabular-nums">
                16.6M+
              </div>
              <div className="mt-2 text-sm font-semibold text-white">
                Người dùng TSMH tại Việt Nam
              </div>
              <div className="mt-1 text-xs text-[#F2BE38]">Đứng thứ 3 toàn cầu</div>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.06] border border-white/15">
              <div className="text-xs text-[#99C7C4]">Dòng tiền Giao dịch</div>
              <div className="mt-2 font-mono text-4xl font-bold text-[#F2BE38] tabular-nums">
                $0.3T USD
              </div>
              <div className="mt-2 text-sm font-semibold text-white">
                Giá trị giao dịch hàng năm
              </div>
              <div className="mt-1 text-xs text-[#5EEAD4]">Top 5 toàn cầu</div>
            </div>
          </div>

          <div className="mt-8 p-5 rounded-xl bg-white/[0.08] border border-[#F2BE38]/40 text-sm sm:text-base text-white">
            <strong className="text-[#F2BE38]">ĐÁNH GIÁ:</strong> Thị trường đã sở hữu một tệp khách hàng khổng lồ, sẵn sàng chi trả và có nhu cầu chuyển đổi số toàn diện.{' '}
            <strong className="underline decoration-[#F2BE38] underline-offset-4">
              Việc đứng ngoài cuộc không còn là một lựa chọn an toàn.
            </strong>
          </div>
        </div>

        {/* 3.3 Legal Framework & Infrastructure Landscape (Page 24) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 5 Policy Milestones */}
          <div className="lg:col-span-7 bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
            <p className="font-mono text-xs text-[#006B68] font-semibold">Hành lang chính sách · Trang 24</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Khung pháp lý &amp; Chính sách của Chính phủ
            </h3>

            <div className="mt-6 space-y-4">
              {VIETNAM_POLICY_MILESTONES.map((item, idx) => (
                <div
                  key={item.code}
                  className="p-4 rounded-xl bg-[#F8FAFA] border border-[#E2ECEB] flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-bold text-[#D49B1A] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="font-display text-sm sm:text-base font-bold text-[#042E2D]">
                      {item.code} — <span className="text-[#006B68]">{item.title}</span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-[#4A6361] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Technology & Market Infrastructure */}
          <div className="lg:col-span-5 bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Hạ tầng &amp; Thị trường · Trang 24</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Sự hình thành Hạ tầng Công nghệ &amp; Thị trường
              </h3>

              <div className="mt-6 space-y-5 divide-y divide-[#EBF0F0]">
                <div className="pt-0">
                  <div className="text-sm font-bold text-[#042E2D]">Hạ tầng Quốc gia</div>
                  <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">
                    Hiệp hội dữ liệu quốc gia công bố nền tảng chuỗi khối <strong className="text-[#006B68]">NDA CHAIN</strong> và hệ thống định danh phi tập trung <strong className="text-[#006B68]">NDA DID</strong>.
                  </p>
                </div>

                <div className="pt-5">
                  <div className="text-sm font-bold text-[#042E2D]">Hạ tầng Doanh nghiệp</div>
                  <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">
                    <strong className="text-[#006B68]">1Matrix</strong> (hệ sinh thái Techcombank) công bố mạng Blockchain <strong className="text-[#006B68]">VBSN</strong> với tư vấn chiến lược từ BCG.
                  </p>
                </div>

                <div className="pt-5">
                  <div className="text-sm font-bold text-[#042E2D]">Sự tham gia của Doanh nghiệp thị trường</div>
                  <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">
                    <strong>7 doanh nghiệp</strong> lớn (TCBS, SSI, MB...) tham gia góp vốn vào các tổ chức vận hành sàn giao dịch tài sản số.
                  </p>
                </div>

                <div className="pt-5">
                  <div className="text-sm font-bold text-[#042E2D]">Điểm nhấn Chiến lược: Trung tâm Tài chính Quốc tế</div>
                  <p className="mt-1 text-sm text-[#4A6361] leading-relaxed">
                    Phát triển đồng bộ tại <strong>TP.HCM</strong> (quy mô lớn, toàn diện) và <strong>Đà Nẵng</strong> (chuyên biệt về fintech, sandbox và tài chính xanh).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3.4 Legal Definitions under Vietnamese Law (Page 25) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="pb-5 border-b border-[#DAE4E3]">
            <p className="font-mono text-xs text-[#006B68] font-semibold">
              Cơ sở pháp lý · Nghị quyết 05/2025/NQ-CP &amp; Luật Công nghiệp công nghệ số 2025 (Hiệu lực 01/01/2026) · Trang 25
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
              Phân định khái niệm Tài sản số và Tài sản mã hóa theo Luật
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Digital Assets */}
            <div className="p-6 rounded-xl bg-[#F4F8F8] border border-[#CFE0DF] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  1. Tài sản số (Digital Assets)
                </h4>
                <Scale className="w-5 h-5 text-[#006B68] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-[#006B68]">
                Khoản 1 Điều 3 NQ 05/2025/NQ-CP &amp; Khoản 2 Điều 47 Luật CNCNS 2025
              </p>
              <p className="text-sm font-medium text-[#0F2423] leading-relaxed">
                Là tài sản theo quy định của Bộ luật Dân sự, được thể hiện dưới dạng dữ liệu số, được tạo lập, phát hành, lưu trữ, chuyển giao và xác thực bởi công nghệ số trên môi trường điện tử.
              </p>
              <div className="pt-3 border-t border-[#DAE4E3] space-y-2 text-xs sm:text-sm text-[#364F4D]">
                <div className="font-semibold text-[#042E2D]">Phân loại Tài sản số (Khoản 2 Điều 47):</div>
                <ol className="list-decimal pl-5 space-y-1">
                  <li><strong>Tài sản ảo trên môi trường điện tử:</strong> Dùng để trao đổi hoặc đầu tư (không gồm chứng khoán, tiền pháp định dạng số, tài sản tài chính khác).</li>
                  <li><strong>Tài sản mã hóa:</strong> Một loại tài sản số sử dụng công nghệ mã hóa hoặc công nghệ số tương đương để xác thực.</li>
                  <li><strong>Tài sản số khác.</strong></li>
                </ol>
              </div>
            </div>

            {/* Crypto Assets */}
            <div className="p-6 rounded-xl bg-[#FBF9F2] border border-[#E6D6AC] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  2. Tài sản mã hóa (Crypto Assets)
                </h4>
                <ShieldAlert className="w-5 h-5 text-[#B88414] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono text-[#9A6E0E]">
                Khoản 2 Điều 3 NQ 05/2025/NQ-CP &amp; Điểm b Khoản 2 Điều 47 Luật CNCNS 2025
              </p>
              <p className="text-sm font-medium text-[#0F2423] leading-relaxed">
                Là một loại tài sản số (tập con đặc thù của Tài sản số) sử dụng công nghệ mã hóa hoặc công nghệ số có chức năng tương tự để xác thực đối với tài sản trong quá trình <strong>Tạo lập → Phát hành → Lưu trữ → Chuyển giao</strong>.
              </p>
              <div className="pt-3 border-t border-[#E6D6AC] space-y-2 text-xs sm:text-sm text-[#364F4D]">
                <div className="font-semibold text-[#9A3412]">
                  KHÔNG BAO GỒM (Các trường hợp loại trừ theo luật định):
                </div>
                <ul className="space-y-1 text-[#7C2D12]">
                  <li>✕ Chứng khoán (Securities)</li>
                  <li>✕ Các dạng số của tiền pháp định (Digital fiat / CBDC)</li>
                  <li>✕ Tài sản tài chính khác theo quy định pháp luật dân sự, tài chính</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#364F4D] bg-[#F8FAFA] p-4 rounded-lg border border-[#E2ECEB]">
            <strong className="text-[#042E2D]">Ý nghĩa pháp lý:</strong> Nghị quyết 05/2025/NQ-CP và Luật Công nghiệp công nghệ số 2025 (hiệu lực từ 01/01/2026) là bước tiến quan trọng xác lập hành lang pháp lý nền tảng cho tài sản số tại Việt Nam, phân định rõ ràng giữa tài sản số, tài sản ảo, tài sản mã hóa và tài sản tài chính truyền thống.
          </p>
        </div>

        {/* 3.5 Interactive Resolution 05/2025/NQ-CP Pilot Ecosystem Explorer (Page 26) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Mô hình Sandbox · Trang 26</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Nghị quyết 05/2025/NQ-CP về triển khai thí điểm thị trường TSMH tại Việt Nam
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4A6361]">
                <span>Hiệu lực: <strong className="text-[#042E2D]">09/09/2025</strong></span>
                <span aria-hidden="true">·</span>
                <span>Thời gian thí điểm: <strong className="text-[#042E2D]">5 năm (9/9/2025 – 9/9/2030)</strong></span>
                <span aria-hidden="true">·</span>
                <span>Cấu trúc: <strong className="text-[#042E2D]">6 chương, 19 điều, 9 biểu mẫu phụ lục</strong></span>
              </div>
            </div>
            <span className="text-xs font-medium text-[#006B68] shrink-0">
              Chọn một chủ thể để xem luồng tương tác
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Ecosystem Architecture Nodes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {NQ05_ACTORS.map((actor, index) => {
                const isSelected = actor.id === selectedActorId;
                const Icon =
                  actor.id === 'mof'
                    ? Landmark
                    : actor.id === 'bank'
                    ? Building2
                    : actor.id === 'investors'
                    ? Users
                    : CheckCircle2;
                return (
                  <button
                    key={actor.id}
                    type="button"
                    onClick={() => setSelectedActorId(actor.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#042E2D] text-white border-[#042E2D]'
                        : 'bg-[#F8FAFA] text-[#0F2423] border-[#DAE4E3] hover:border-[#006B68]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#F2BE38]' : 'text-[#006B68]'
                        }`}
                      >
                        Chủ thể 0{index + 1}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${isSelected ? 'text-[#5EEAD4]' : 'text-[#4A6361]'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1.5 font-display text-sm sm:text-base font-bold">
                      {actor.name}
                    </div>
                    <div
                      className={`mt-1 text-xs leading-snug ${
                        isSelected ? 'text-[#C7DFDD]' : 'text-[#4A6361]'
                      }`}
                    >
                      {actor.role}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Actor Detail & Connections */}
            <div className="lg:col-span-5 bg-[#F4F8F8] border border-[#CFE0DF] rounded-xl p-6 space-y-4">
              <div>
                <div className="font-mono text-xs font-semibold text-[#006B68]">Chi tiết vai trò pháp lý</div>
                <h4 className="mt-1 font-display text-xl font-bold text-[#042E2D]">
                  {selectedActor.name}
                </h4>
                <p className="text-xs font-medium text-[#B88414] mt-0.5">{selectedActor.role}</p>
              </div>
              <p className="text-sm text-[#364F4D] leading-relaxed">{selectedActor.detail}</p>
              <div className="pt-4 border-t border-[#DAE4E3]">
                <div className="text-xs font-semibold text-[#042E2D] mb-2.5">
                  Luồng tương tác &amp; Nghiệp vụ trực tiếp:
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#364F4D]">
                  {selectedActor.connections.map((conn) => (
                    <li key={conn} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#006B68] shrink-0" />
                      <span>{conn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Expert Compliance & Risk Controls under Resolution 05 */}
          <div className="mt-8 pt-6 border-t border-[#DAE4E3] space-y-4">
            <div>
              <div className="font-mono text-xs font-semibold text-[#006B68]">
                Góc nhìn tuân thủ &amp; Quản trị rủi ro · Nghị quyết 05/2025/NQ-CP
              </div>
              <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">
                4 yêu cầu trọng yếu đối với định chế tham gia thị trường thí điểm
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {NQ05_COMPLIANCE_PILLARS.map((pillar, i) => (
                <div key={pillar.title} className="p-4 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3]">
                  <span className="font-mono text-xs font-bold text-[#D49B1A]">0{i + 1}</span>
                  <div className="mt-1 font-display text-sm font-bold text-[#042E2D]">
                    {pillar.title}
                  </div>
                  <p className="mt-1.5 text-xs text-[#4A6361] leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
