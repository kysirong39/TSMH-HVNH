import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { DISCUSSION_TOPICS, GLOSSARY_TERMS } from '../data/presentationData';

type DappStage = 'web2' | 'web3-pure' | 'hybrid';

export default function Section5Appendix() {
  // Interactive Discussion Accordion (Page 32)
  const [openTopic, setOpenTopic] = useState<string>('01');

  // Searchable & Filterable 15-Term Glossary (Page 34)
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('Tất cả');
  const categories = ['Tất cả', 'Tài sản số', 'Cơ chế vận hành', 'Sàn & Tài chính', 'Hạ tầng & Công nghệ'];

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCat = glossaryCategory === 'Tất cả' || item.category === glossaryCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesText =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [searchQuery, glossaryCategory]);

  // Token Standard Deep-Dive Switcher (Page 35)
  const [tokenView, setTokenView] = useState<'standards' | 'functions'>('standards');

  // dApp Hybrid Architecture Switcher (Page 36)
  const [dappStage, setDappStage] = useState<DappStage>('hybrid');

  return (
    <section id="phu-luc" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 5.1 Discussion Section (Page 32) */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <p className="font-mono text-sm font-semibold text-[#006B68] tracking-wide">
              Phần Thảo luận · Trang 32
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#042E2D] tracking-tight">
              Gợi ý câu hỏi thảo luận chuyên đề MIS – Học Viện Ngân hàng
            </h2>
            <p className="mt-3 text-base text-[#4A6361]">
              Nhấn vào từng chủ đề thảo luận để mở gợi ý phân tích tổng hợp từ nội dung chuyên đề.
            </p>
          </div>

          <div className="space-y-3">
            {DISCUSSION_TOPICS.map((topic) => {
              const isOpen = openTopic === topic.num;
              return (
                <div
                  key={topic.num}
                  className="bg-white border border-[#DAE4E3] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenTopic(isOpen ? '' : topic.num)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F8FAFA] transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm font-bold text-[#D49B1A] shrink-0">
                        {topic.num}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold text-[#042E2D]">
                        {topic.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#006B68] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#4A6361] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-[#EBF0F0] bg-[#F8FAFA] text-sm sm:text-base text-[#364F4D] leading-relaxed">
                      <strong className="text-[#006B68]">Gợi ý phân tích: </strong>
                      {topic.insight}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5.2 Appendix: Searchable 15-Term Glossary (Pages 33–34) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Phụ lục tham khảo · Trang 33–34</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Từ điển Thuật ngữ và Khái niệm cốt lõi (15 thuật ngữ)
              </h3>
            </div>
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#4A6361] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm thuật ngữ (VD: RWA, Mint, DEX)..."
                aria-label="Tìm kiếm thuật ngữ"
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F8FAFA] border border-[#DAE4E3] rounded-lg text-[#0F2423] placeholder:text-[#6B8583] focus:outline-none focus:ring-2 focus:ring-[#006B68]"
              />
            </div>
          </div>

          {/* Category filter tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGlossaryCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  glossaryCategory === cat
                    ? 'bg-[#042E2D] text-white'
                    : 'bg-[#F1F6F6] text-[#4A6361] hover:text-[#042E2D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredTerms.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#4A6361]">
              Không tìm thấy thuật ngữ phù hợp với &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTerms.map((item) => (
                <div
                  key={item.term}
                  className="p-5 rounded-xl bg-[#F8FAFA] border border-[#E2ECEB] flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono text-[#006B68]">{item.category}</div>
                    <h4 className="mt-1 font-display text-base font-bold text-[#042E2D]">
                      {item.term}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#364F4D] leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5.3 Deep-Dive Token Standards & Functions (Page 35) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Sản phẩm công nghệ cơ sở · Trang 35</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Phân tích chuyên sâu về Token &amp; Bộ tiêu chuẩn ERC
              </h3>
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#F1F6F6] rounded-lg self-start">
              <button
                type="button"
                onClick={() => setTokenView('standards')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  tokenView === 'standards'
                    ? 'bg-[#042E2D] text-white'
                    : 'text-[#4A6361] hover:text-[#042E2D]'
                }`}
              >
                Tiêu chuẩn ERC (FT / NFT / SFT)
              </button>
              <button
                type="button"
                onClick={() => setTokenView('functions')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  tokenView === 'functions'
                    ? 'bg-[#042E2D] text-white'
                    : 'text-[#4A6361] hover:text-[#042E2D]'
                }`}
              >
                Utility vs Security vs Governance
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#364F4D] bg-[#F4F8F8] p-4 rounded-lg border border-[#CFE0DF] leading-relaxed">
            <strong className="text-[#042E2D]">Phân biệt Coin và Token:</strong> Token là đồng tiền số hoặc tài sản kỹ thuật số chạy trên nền tảng blockchain sẵn có mà <strong>không có blockchain riêng</strong> (tiền số/coin thì có blockchain riêng). Ví dụ: <strong>ETH</strong> là tiền số của mạng blockchain Ethereum, còn <strong>USDT</strong> là token chạy trên Ethereum, BNB Chain...
          </p>

          {tokenView === 'standards' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  code: 'ERC-20',
                  name: 'Fungible Tokens (FT)',
                  vi: 'Token có thể phân chia & thay thế',
                  desc: 'Loại token có giá trị tương đương với nhau và hoàn toàn có thể được sử dụng thay thế cho một token khác cùng loại (VD: USDT, USDC, điểm thưởng).',
                },
                {
                  code: 'ERC-721',
                  name: 'Non-Fungible Tokens (NFT)',
                  vi: 'Token không thể thay thế',
                  desc: 'Loại token được mã hóa cho một tài sản độc nhất vô nhị, không thể thay thế tương đương 1–1 (VD: chứng chỉ quyền sở hữu tài sản, tác phẩm số).',
                },
                {
                  code: 'ERC-1155',
                  name: 'Semi-Fungible Tokens (SFT)',
                  vi: 'Token bán thay thế',
                  desc: 'Các token thể hiện đồng thời hoặc luân phiên đặc điểm của cả FT và NFT tại các thời điểm khác nhau trong vòng đời (VD: vé sự kiện trước và sau khi sử dụng).',
                },
              ].map((std) => (
                <div
                  key={std.code}
                  className="p-6 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-2"
                >
                  <div className="font-mono text-sm font-bold text-[#D49B1A]">{std.code}</div>
                  <h4 className="font-display text-lg font-bold text-[#042E2D]">{std.name}</h4>
                  <div className="text-xs font-semibold text-[#006B68]">{std.vi}</div>
                  <p className="pt-2 text-sm text-[#4A6361] leading-relaxed">{std.desc}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3]">
                <div className="font-mono text-xs font-bold text-[#006B68]">01 · TIỆN ÍCH</div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">Utility Tokens</h4>
                <ul className="mt-3 space-y-1.5 text-sm text-[#364F4D]">
                  <li>• Mua để truy cập sử dụng dịch vụ trong hệ sinh thái.</li>
                  <li>• Không đi kèm quyền sở hữu tài sản/cổ phần.</li>
                  <li>• Ít chịu quản lý chứng khoán (Unregulated).</li>
                  <li>• Thường bán rộng rãi (Crowd sales) &amp; niêm yết trên sàn crypto.</li>
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-[#FBF9F2] border border-[#E6D6AC]">
                <div className="font-mono text-xs font-bold text-[#B88414]">02 · CHỨNG KHOÁN</div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">Security Tokens</h4>
                <ul className="mt-3 space-y-1.5 text-sm text-[#364F4D]">
                  <li>• Đầu tư với kỳ vọng sinh lời tài chính.</li>
                  <li>• Đại diện cho quyền sở hữu tài sản thực / cổ phần / trái phiếu.</li>
                  <li>• Chịu sự quản lý pháp lý chặt chẽ (Regulated).</li>
                  <li>• Hướng đến nhà đầu tư chuyên nghiệp; niêm yết trên sàn được cấp phép.</li>
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-[#F4F8F8] border border-[#CFE0DF]">
                <div className="font-mono text-xs font-bold text-[#006B68]">03 · QUẢN TRỊ</div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#042E2D]">Governance Tokens</h4>
                <ul className="mt-3 space-y-1.5 text-sm text-[#364F4D]">
                  <li>• Trao quyền biểu quyết cho người nắm giữ trong tổ chức tự trị phi tập trung (DAO).</li>
                  <li>• Quyết định nâng cấp giao thức, biểu phí và phân bổ ngân quỹ dự án.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* 5.4 Interactive dApp Hybrid Architecture Switcher (Page 36) */}
        <div className="bg-white border border-[#DAE4E3] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DAE4E3]">
            <div>
              <p className="font-mono text-xs text-[#006B68] font-semibold">Kiến trúc kỹ thuật · Trang 36</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#042E2D]">
                Tiến hóa Kiến trúc Ứng dụng dApps (Hybrid Architecture)
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F6F6] rounded-lg self-start">
              {[
                { id: 'web2' as const, label: '1. Kiến trúc Web2 truyền thống' },
                { id: 'web3-pure' as const, label: '2. dApp thuần Blockchain' },
                { id: 'hybrid' as const, label: '3. dApp Hybrid thực tế (Production)' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setDappStage(st.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    dappStage === st.id
                      ? 'bg-[#042E2D] text-white'
                      : 'text-[#4A6361] hover:text-[#042E2D]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Architecture Diagram Panels */}
          {dappStage === 'web2' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 p-6 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3">
                <div className="text-center font-mono text-xs text-[#4A6361]">Người dùng → Browser → Internet</div>
                <div className="p-5 rounded-xl border border-dashed border-[#94A3B8] bg-white space-y-3">
                  <div className="text-xs font-semibold text-[#042E2D]">Web Server tập trung</div>
                  <div className="p-3 rounded-lg bg-[#FEF3C7] text-center text-xs font-semibold text-[#78350F]">
                    Front-end (JavaScript, HTML, CSS)
                  </div>
                  <div className="text-center text-xs text-[#64748B]">↕</div>
                  <div className="p-3 rounded-lg bg-[#CCFBF1] text-center text-xs font-semibold text-[#115E59]">
                    Back-end (Node.js, Python, Java, Go...)
                  </div>
                  <div className="text-center text-xs text-[#64748B]">↕</div>
                  <div className="p-3 rounded-lg bg-[#DBEAFE] text-center text-xs font-semibold text-[#1E3A8A]">
                    Database tập trung (SQL / NoSQL)
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Giai đoạn 1: Ứng dụng Web2 truyền thống
                </h4>
                <p className="text-sm text-[#4A6361] leading-relaxed">
                  Toàn bộ logic nghiệp vụ (Back-end) và cơ sở dữ liệu (Database) nằm tập trung trên máy chủ của một tổ chức duy nhất. Tốc độ cao và dễ kiểm soát nhưng tồn tại điểm lỗi tập trung và người dùng phải tin tưởng tuyệt đối vào đơn vị vận hành.
                </p>
              </div>
            </div>
          )}

          {dappStage === 'web3-pure' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 p-6 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3">
                <div className="text-center font-mono text-xs text-[#4A6361]">Người dùng → Browser → Internet</div>
                <div className="p-4 rounded-xl border border-dashed border-[#94A3B8] bg-white">
                  <div className="p-3 rounded-lg bg-[#FEF3C7] text-center text-xs font-semibold text-[#78350F]">
                    Front-end (JavaScript, HTML, CSS)
                  </div>
                </div>
                <div className="text-center text-xs font-mono text-[#006B68]">↕ Giao tiếp trực tiếp chuỗi khối</div>
                <div className="p-5 rounded-xl border border-dashed border-[#006B68] bg-[#F4F9F9] space-y-3">
                  <div className="text-xs font-semibold text-[#006B68]">Ethereum Blockchain</div>
                  <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-mono">
                    {['Smart Contract 1', 'Smart Contract 2', 'Smart Contract 3', 'Smart Contract 4'].map((sc) => (
                      <div key={sc} className="p-2 rounded bg-white border border-[#CFE0DF] text-[#042E2D]">
                        {sc}
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-lg bg-[#042E2D] text-center text-xs font-semibold text-[#F2BE38]">
                    Ethereum Virtual Machine (EVM) → Chuỗi các Block liên kết
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h4 className="font-display text-lg font-bold text-[#042E2D]">
                  Giai đoạn 2: Mô hình dApp thuần Blockchain (Lý thuyết)
                </h4>
                <p className="text-sm text-[#4A6361] leading-relaxed">
                  Back-end và Database truyền thống được thay thế hoàn toàn bằng Smart Contract chạy trên máy ảo EVM. Tuy nhiên, việc truy vấn dữ liệu lịch sử chậm, chi phí gas cao và không lưu được tệp lớn đòi hỏi kiến trúc lai trong thực tế.
                </p>
              </div>
            </div>
          )}

          {dappStage === 'hybrid' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-[#F8FAFA] border border-[#DAE4E3] space-y-3">
                  <div className="font-mono text-xs font-bold text-[#006B68]">LỚP GIAO TIẾP &amp; KÝ SỐ</div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#364F4D]">
                    <li>• <strong>Browser &amp; Frontend:</strong> Giao diện web (React/HTML/JS) kết nối Internet/Hosting.</li>
                    <li>• <strong>Signer / Wallet (MetaMask):</strong> Ký xác thực giao dịch bằng khóa riêng của người dùng.</li>
                    <li>• <strong>JSON-RPC Provider:</strong> Alchemy, Infura, QuickNode làm cổng kết nối ổn định tới Node.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F9F9] border border-[#CFE0DF] space-y-3">
                  <div className="font-mono text-xs font-bold text-[#006B68]">LỚP TỐI ƯU &amp; MỞ RỘNG (HYBRID)</div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#364F4D]">
                    <li>• <strong>Indexer (The Graph):</strong> Đánh chỉ mục dữ liệu chuỗi khối giúp truy vấn cực nhanh.</li>
                    <li>• <strong>Centralized Backend &amp; Storage DB:</strong> Xử lý nghiệp vụ off-chain, KYC, phân tích và bộ đệm tốc độ cao.</li>
                    <li>• <strong>L2 Scaling Solutions:</strong> Polygon, ZK Rollups, Optimistic Rollups giảm phí gas &amp; tăng TPS.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-[#042E2D] text-white space-y-3">
                  <div className="font-mono text-xs font-bold text-[#F2BE38]">LỚP CHUỖI KHỐI &amp; DỮ LIỆU NGOÀI</div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#D6E8E7]">
                    <li>• <strong>Blockchain &amp; Smart Contracts (EVM):</strong> Ghi nhận trạng thái sở hữu, chuyển giao giá trị bất biến.</li>
                    <li>• <strong>Oracles:</strong> Đưa dữ liệu thế giới thực (tỷ giá, vận đơn, hải quan) vào Smart Contract.</li>
                    <li>• <strong>IPFS / SWARM:</strong> Lưu trữ tệp tài liệu phân tán thay vì lưu trực tiếp on-chain.</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-[#4A6361] leading-relaxed">
                <strong className="text-[#042E2D]">Vì sao Ngân hàng ưu tiên kiến trúc dApp Hybrid?</strong> Mô hình lai kết hợp độ tin cậy bất biến của Blockchain (On-chain) với hiệu năng cao, khả năng tuân thủ KYC/AML và lưu trữ bảo mật của hạ tầng ngân hàng truyền thống (Off-chain Backend + Indexer + L2 Scaling).
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
