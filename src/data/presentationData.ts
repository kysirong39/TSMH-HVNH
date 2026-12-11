const BASE_URL = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? './';
export const SOURCE_PDF_PATH = `${BASE_URL}assets/aistudio/4._T_i_s_n_m__ho__v___ng_d_ng_trong_ng_n_h_ng_-_Di_n_gi__Nguy_n_Th_nh_Long_-_Ph__tr__ng_ph_ng_CNTT_-_Trung_t_m_AI_____i_m_i_s_ng_t_o_d987f2cb.pdf`;

export const PRESENTATION_META = {
  title: 'Blockchain & Tài sản mã hóa và Tiềm năng ứng dụng cho các Ngân hàng Việt Nam',
  subtitle: 'Chuyên đề lớp MIS – Học Viện Ngân hàng',
  dateLocation: 'Hà Nội, tháng 12/2025',
  speaker: 'Nguyễn Thành Long',
  speakerRole: 'Phó trưởng phòng CNTT – Trung tâm AI & Đổi mới sáng tạo (BIDV)',
  totalPages: 36,
};

export const AGENDA_CHAPTERS = [
  {
    id: 'phan-1',
    num: '01',
    shortTitle: 'Tổng quan Blockchain',
    title: 'Giới thiệu về công nghệ Blockchain & Tài sản mã hóa',
    slides: 'Trang 3–12',
    summary:
      'Khái niệm cốt lõi, cấu trúc chuỗi khối, quy trình 7 bước, 4 mô hình Blockchain, Smart Contract, các sản phẩm cơ bản, DeFi, Web3 và DePIN.',
  },
  {
    id: 'phan-2',
    num: '02',
    shortTitle: 'Xu hướng & Ứng dụng',
    title: 'Xu hướng công nghệ và ứng dụng Tài sản mã hóa (TSMH)',
    slides: 'Trang 13–20',
    summary:
      'Xu hướng ngân hàng 2025–2030 (Agentic AI, RWA, PQC), bùng nổ Stablecoin ($18,4T), Tokenization ($16,1T), SWIFT vs Stablecoin và Case Study quốc tế.',
  },
  {
    id: 'phan-3',
    num: '03',
    shortTitle: 'Thực trạng Việt Nam',
    title: 'Hiện trạng ứng dụng và khung pháp lý tại Việt Nam',
    slides: 'Trang 21–26',
    summary:
      'Thực tiễn triển khai tại Big4, TPBank, TCBS, 1Matrix; quy mô 16,6 triệu người dùng; Luật CNCNS 2025 và mô hình thí điểm Nghị quyết 05/2025/NQ-CP.',
  },
  {
    id: 'phan-4',
    num: '04',
    shortTitle: 'Chiến lược Ngân hàng',
    title: 'TSMH – Cơ hội và thách thức cho các ngân hàng Việt Nam',
    slides: 'Trang 27–31',
    summary:
      'Phân lớp hạ tầng 4 tầng và vai trò NHTM, ma trận cơ hội – thách thức, 6 bài toán ứng dụng trọng điểm và khuyến nghị tiếp cận thận trọng.',
  },
];

export const BLOCKCHAIN_7_STEPS = [
  {
    step: 1,
    title: 'Khởi tạo yêu cầu giao dịch',
    en: 'A transaction is requested',
    detail:
      'Người dùng hoặc tổ chức gửi một yêu cầu giao dịch (chuyển tiền, ký kết hợp đồng thông minh, hoặc cập nhật hồ sơ) từ thiết bị cá nhân.',
  },
  {
    step: 2,
    title: 'Phát tán tới mạng ngang hàng (P2P)',
    en: 'Broadcasted to P2P network of nodes',
    detail:
      'Giao dịch được phát tán rộng rãi đến mạng lưới ngang hàng (Peer-to-Peer) bao gồm hàng nghìn máy tính độc lập gọi là các nút (nodes).',
  },
  {
    step: 3,
    title: 'Xác thực qua thuật toán đồng thuận',
    en: 'Network of nodes validates transaction',
    detail:
      'Mạng lưới các nút sử dụng các thuật toán mật mã đã định sẵn (PoW, PoS...) để xác thực tính hợp lệ của giao dịch và trạng thái người dùng.',
  },
  {
    step: 4,
    title: 'Định danh nội dung tài sản & hợp đồng',
    en: 'Verified transaction payload',
    detail:
      'Giao dịch đã được xác thực có thể liên quan đến tiền mã hóa (cryptocurrency), hợp đồng thông minh, hồ sơ tài sản hoặc thông tin nghiệp vụ khác.',
  },
  {
    step: 5,
    title: 'Đóng gói thành khối dữ liệu mới',
    en: 'Combined into a new block for ledger',
    detail:
      'Giao dịch hợp lệ được gộp chung với các giao dịch khác, băm qua cây Merkle (Merkle Tree) để hình thành một khối dữ liệu (block) mới cho sổ cái.',
  },
  {
    step: 6,
    title: 'Gắn kết bất biến vào chuỗi khối',
    en: 'New block added permanently to chain',
    detail:
      'Khối mới chứa mã băm của khối liền trước được nối vào chuỗi khối hiện tại — mang tính vĩnh viễn và không thể sửa đổi hay xóa bỏ.',
  },
  {
    step: 7,
    title: 'Hoàn tất & cập nhật đồng bộ',
    en: 'The transaction is now finished',
    detail:
      'Giao dịch hoàn tất, mọi nút trong mạng lưới đều cập nhật bản sao sổ cái đồng bộ theo thời gian thực và trả kết quả về cho người dùng.',
  },
];

export const BLOCKCHAIN_6_TRAITS = [
  {
    id: 'decentralized',
    title: 'Phi tập trung',
    points: [
      'Không có máy chủ trung tâm. Dữ liệu phân tán trên hàng ngàn máy tính.',
      'Loại bỏ điểm yếu tập trung (Single Point of Failure).',
    ],
  },
  {
    id: 'immutable',
    title: 'Bất biến',
    points: [
      'Dữ liệu đã ghi vào chuỗi khối không thể thay đổi hay xóa bỏ.',
      'Đảm bảo tính toàn vẹn dữ liệu tuyệt đối trong suốt vòng đời.',
    ],
  },
  {
    id: 'transparent',
    title: 'Minh bạch',
    points: [
      'Giao dịch công khai trên sổ cái, bất kỳ bên liên quan nào cũng có thể kiểm tra.',
      'Danh tính người tham gia được mã hóa để đảm bảo quyền riêng tư và bảo mật.',
    ],
  },
  {
    id: 'security',
    title: 'Bảo mật cao',
    points: [
      'Sử dụng mật mã học tiên tiến (hàm băm mật mã, chữ ký số bất đối xứng).',
      'Tấn công sửa đổi đòi hỏi >51% sức mạnh tính toán toàn mạng (gần như bất khả thi).',
    ],
  },
  {
    id: 'consensus',
    title: 'Cơ chế đồng thuận',
    points: [
      'Các máy tính (nodes) phải đạt đồng thuận về tính hợp lệ giao dịch trước khi ghi nhận.',
      'Các cơ chế phổ biến: Proof of Work (PoW), Proof of Stake (PoS)...',
    ],
  },
  {
    id: 'trustless',
    title: 'Không cần trung gian',
    points: [
      'Người dùng giao dịch trực tiếp ngang hàng (P2P).',
      'Sự tin cậy dựa trên toán học, mã hóa và cơ chế đồng thuận, không phụ thuộc trung gian truyền thống.',
    ],
  },
];

export interface BlockchainModel {
  id: 'public' | 'private' | 'hybrid' | 'consortium';
  name: string;
  subtitle: string;
  tagline: string;
  permission: string;
  speedLabel: string;
  speedScore: number;
  transparencyLabel: string;
  transparencyScore: number;
  decentralizationLabel: string;
  decentralizationScore: number;
  costLabel: string;
  costEfficiencyScore: number;
  pros: string;
  cons: string;
  examples: string[];
  bankingUseCases: string;
  summaryPick: string;
}

export const BLOCKCHAIN_MODELS: BlockchainModel[] = [
  {
    id: 'public',
    name: 'Public Blockchain',
    subtitle: 'Phi tập trung / Mở',
    tagline: 'Không cần cấp quyền (Permissionless). Ai cũng có thể tham gia, giao dịch và xác thực.',
    permission: 'Không cần (Permissionless)',
    speedLabel: 'Chậm (phân tán toàn mạng)',
    speedScore: 30,
    transparencyLabel: 'Rất cao (100% công khai)',
    transparencyScore: 100,
    decentralizationLabel: 'Rất cao (Toàn cầu)',
    decentralizationScore: 100,
    costLabel: 'Thường cao (phí Gas)',
    costEfficiencyScore: 35,
    pros: 'Minh bạch tuyệt đối, chống kiểm duyệt, mở rộng cộng đồng mạnh mẽ.',
    cons: 'Tốc độ xử lý chậm, chi phí triển khai và phí gas cao.',
    examples: ['Bitcoin', 'Ethereum', 'Solana', 'Polkadot'],
    bankingUseCases: 'DeFi lending (Aave, Compound), chuyển tiền xuyên biên giới (Stellar).',
    summaryPick: 'DeFi toàn cầu, mở rộng cộng đồng',
  },
  {
    id: 'private',
    name: 'Private Blockchain',
    subtitle: 'Nội bộ / Đóng',
    tagline: 'Có cấp quyền (Permissioned). Một tổ chức duy nhất kiểm soát và vận hành hoàn toàn.',
    permission: 'Nội bộ (Permissioned)',
    speedLabel: 'Nhanh (ít nút xác thực)',
    speedScore: 95,
    transparencyLabel: 'Thấp (chỉ nội bộ)',
    transparencyScore: 25,
    decentralizationLabel: 'Thấp (tập trung hóa)',
    decentralizationScore: 20,
    costLabel: 'Thấp – Trung bình',
    costEfficiencyScore: 85,
    pros: 'Bảo mật nội bộ tối đa, tốc độ cực nhanh, dễ tùy chỉnh nghiệp vụ.',
    cons: 'Thiếu minh bạch bên ngoài, rủi ro tập trung quyền lực.',
    examples: ['Hyperledger Fabric', 'R3 Corda'],
    bankingUseCases: 'Quản lý tài sản đảm bảo, quản trị rủi ro nội bộ, e-KYC nội bộ.',
    summaryPick: 'Vận hành nội bộ, bảo mật cao',
  },
  {
    id: 'hybrid',
    name: 'Hybrid Blockchain',
    subtitle: 'Mạng lai / Công & Tư',
    tagline: 'Kết hợp công khai & riêng tư. Kiểm soát phần riêng tư, công khai phần còn lại.',
    permission: 'Kết hợp (Public & Private)',
    speedLabel: 'Trung bình (tối ưu tùy thiết kế)',
    speedScore: 68,
    transparencyLabel: 'Tùy chỉnh (chọn phần công khai)',
    transparencyScore: 65,
    decentralizationLabel: 'Trung bình (linh hoạt)',
    decentralizationScore: 60,
    costLabel: 'Trung bình – Cao',
    costEfficiencyScore: 58,
    pros: 'Linh hoạt cao, kết hợp lợi thế công–tư, tối ưu chi phí vận hành theo phân lớp.',
    cons: 'Kiến trúc đa tầng phức tạp, khó nâng cấp nếu thiếu chuẩn hóa.',
    examples: ['XinFin (XDC)', 'Polygon CDK', 'IBM Blockchain'],
    bankingUseCases: 'Token hóa tín chỉ carbon/ESG, giao dịch liên ngân hàng công khai một phần.',
    summaryPick: 'Lai công–tư, linh hoạt',
  },
  {
    id: 'consortium',
    name: 'Consortium Blockchain',
    subtitle: 'Liên minh / Đa tổ chức',
    tagline: 'Cấp quyền theo nhóm (Permissioned). Nhiều tổ chức cùng đồng thuận kiểm soát chung.',
    permission: 'Nhóm tổ chức (Consortium)',
    speedLabel: 'Nhanh (phù hợp xử lý nghiệp vụ)',
    speedScore: 85,
    transparencyLabel: 'Trung bình (giữa liên minh)',
    transparencyScore: 55,
    decentralizationLabel: 'Vừa phải (chia sẻ đa bên)',
    decentralizationScore: 55,
    costLabel: 'Trung bình',
    costEfficiencyScore: 72,
    pros: 'Hợp tác đa bên hiệu quả, bảo mật cao giữa các thành viên tham gia.',
    cons: 'Vận hành phức tạp, cần cơ chế quản trị đồng thuận chặt chẽ giữa các bên.',
    examples: ['Contour (LC)', 'Komgo', 'Marco Polo'],
    bankingUseCases: 'Thư tín dụng số (LC), tài trợ thương mại, chia sẻ e-KYC liên ngân hàng.',
    summaryPick: 'Liên minh liên ngân hàng, tài trợ thương mại',
  },
];

export const CORE_PRODUCTS = [
  {
    num: '01',
    title: 'Các đồng tiền số (Crypto)',
    headlineMetric: '~1,7 nghìn tỷ USD',
    metricNote: 'Quy mô thị trường (12/2026)',
    bullets: [
      'Bitcoin (BTC): Ra đời năm 2009; đã đào ~20,12 / 21 triệu BTC (dự kiến đào hết năm 2140).',
      'Cơ cấu vốn hóa (12/2026): BTC chiếm ~57% (~1T USD); ETH đạt ~180–200 tỷ USD.',
      'Altcoins: Các đồng tiền ngoài BTC bao gồm ETH, BNB, SOL, Stablecoin, CBDC, Meme coin.',
    ],
  },
  {
    num: '02',
    title: 'Stablecoin',
    headlineMetric: '~280 tỷ USD',
    metricNote: 'Tổng vốn hóa (12/2026)',
    bullets: [
      'Khái niệm: Tiền số neo giá vào tài sản ổn định như tiền pháp định (USD, EUR) hoặc vàng (PAXG).',
      'Thị phần dẫn đầu (12/2026): USDT (~172 tỷ USD) và USDC (~69 tỷ USD).',
      'Vai trò: Bảo toàn sức mua tại các nước lạm phát cao và thanh toán xuyên biên giới tức thời.',
    ],
  },
  {
    num: '03',
    title: 'Tiền kỹ thuật số NHTW (CBDC)',
    headlineMetric: '146 quốc gia',
    metricNote: '>98% GDP toàn cầu đang nghiên cứu',
    bullets: [
      'Khái niệm: Dạng kỹ thuật số của tiền pháp định quốc gia, được Ngân hàng Trung ương hỗ trợ và phát hành.',
      'Xu hướng (Atlantic Council 2026): 146 quốc gia/liên minh nghiên cứu; 77 nước đang phát triển/thí điểm.',
      'Phát hành chính thức: 3 quốc gia (Bahamas, Jamaica, Nigeria); các dự án nổi bật: e-CNY, e-Rupee, mBridge.',
    ],
  },
  {
    num: '04',
    title: 'Token',
    headlineMetric: 'ERC-20 · 721 · 1155',
    metricNote: 'Chạy trên blockchain sẵn có',
    bullets: [
      'Khái niệm: Tài sản số chạy trên blockchain sẵn có, không có blockchain riêng (VD: USDT trên Ethereum).',
      'Tiêu chuẩn kỹ thuật: FT (ERC-20, thay thế được), NFT (ERC-721, độc nhất), SFT (ERC-1155, bán thay thế).',
      'Phân loại chức năng: Utility (tiện ích), Security (chứng khoán), Governance (quản trị).',
    ],
  },
];

export const APPLICATION_DOMAINS = [
  {
    title: 'Tài chính (DeFi)',
    desc: 'Dịch vụ cho vay, thanh toán, bảo hiểm không qua trung gian.',
  },
  {
    title: 'Cung ứng & Logistics',
    desc: 'Truy xuất nguồn gốc, minh bạch hóa chuỗi cung ứng toàn cầu.',
  },
  {
    title: 'Nông nghiệp',
    desc: 'Giám sát chuỗi giá trị nông sản, chống hàng giả hiệu quả.',
  },
  {
    title: 'Y tế',
    desc: 'Lưu trữ bệnh án bảo mật, kiểm soát chuỗi cung ứng dược phẩm.',
  },
  {
    title: 'Giáo dục',
    desc: 'Xác thực bằng cấp, chứng chỉ số bất biến, chống gian lận.',
  },
  {
    title: 'Trò chơi (Gaming)',
    desc: 'Sở hữu tài sản số thực sự, mô hình kinh tế Play-to-Earn.',
  },
  {
    title: 'Mạng xã hội (Social)',
    desc: 'Truyền thông phi tập trung, bảo mật dữ liệu và quyền riêng tư.',
  },
];

export const DEFI_MODULES = [
  { name: 'Lending & Borrowing', vi: 'Cho vay & Vay mượn' },
  { name: 'Stablecoins', vi: 'Tiền ổn định' },
  { name: 'Derivatives', vi: 'Phái sinh' },
  { name: 'Margin Trading', vi: 'Giao dịch ký quỹ' },
  { name: 'Insurance', vi: 'Bảo hiểm phi tập trung' },
  { name: 'Decentralized Exchanges', vi: 'Sàn giao dịch DEX' },
];

export const DEPIN_PILLARS = [
  {
    id: 'compute',
    title: 'Điện toán & Trí tuệ nhân tạo',
    en: 'Compute & AI',
    desc: 'Huy động sức mạnh tính toán GPU/CPU nhàn rỗi phục vụ huấn luyện mô hình AI, kết xuất đồ họa (rendering) và điện toán đám mây.',
    projects: [
      { name: 'Render Network (RENDER)', desc: 'Kết xuất 3D & điện toán GPU cho AI.' },
      { name: 'Akash Network (AKT)', desc: 'Sàn điện toán đám mây mã nguồn mở.' },
      { name: 'io.net (IO)', desc: 'Mạng lưới cụm GPU quy mô lớn cho AI & ML.' },
      { name: 'Aethir (ATH)', desc: 'Hạ tầng GPU đám mây cho doanh nghiệp & gaming.' },
      { name: 'Bittensor (TAO)', desc: 'Mạng học máy & trí tuệ nhân tạo phi tập trung.' },
    ],
  },
  {
    id: 'storage',
    title: 'Lưu trữ dữ liệu',
    en: 'Decentralized Storage',
    desc: 'Lưu trữ dữ liệu phân tán trên mạng lưới toàn cầu, mã hóa an toàn, chống kiểm duyệt, giá rẻ hơn 70–80% so với đám mây truyền thống.',
    projects: [
      { name: 'Filecoin (FIL)', desc: 'Mạng lưu trữ dữ liệu phi tập trung lớn nhất.' },
      { name: 'Arweave (AR)', desc: 'Giải pháp lưu trữ dữ liệu vĩnh viễn (permanent storage).' },
      { name: 'Storj (STORJ)', desc: 'Lưu trữ đám mây phi tập trung tương thích S3.' },
      { name: 'Sia (SC)', desc: 'Mạng lưu trữ phân tán bảo mật cao.' },
    ],
  },
  {
    id: 'wireless',
    title: 'Mạng không dây & Viễn thông',
    en: 'Wireless & Telecom',
    desc: 'Xây dựng mạng di động 5G, Wi-Fi và kết nối Internet vạn vật (IoT) bằng cách khuyến khích cá nhân tự vận hành thiết bị phát sóng (Hotspot).',
    projects: [
      { name: 'Helium (HNT / MOBILE)', desc: 'Mạng không dây phi tập trung lớn nhất cho IoT và 5G di động.' },
      { name: 'WiFi Map', desc: 'Mạng lưới chia sẻ điểm truy cập Wi-Fi toàn cầu.' },
      { name: 'Nodle', desc: 'Mạng kết nối thiết bị IoT qua điện thoại thông minh.' },
    ],
  },
  {
    id: 'sensors',
    title: 'Băng thông, Bản đồ & Cảm biến',
    en: 'Data & Sensors',
    desc: 'Thu thập dữ liệu thực tế (bản đồ, giao thông, môi trường) và chia sẻ băng thông Internet nhàn rỗi để cung cấp dữ liệu huấn luyện AI.',
    projects: [
      { name: 'Grass (GRASS)', desc: 'Chia sẻ băng thông nhàn rỗi thu thập dữ liệu web cho AI.' },
      { name: 'Hivemapper (HONEY)', desc: 'Vẽ bản đồ 3D toàn cầu qua camera hành trình.' },
      { name: 'DIMO', desc: 'Kết nối và khai thác dữ liệu phương tiện giao thông.' },
      { name: 'GEODNET', desc: 'Mạng lưới định vị vệ tinh độ chính xác cao RTK.' },
    ],
  },
];

// Slide 15 Chart 1: Visa & Mastercard vs Stablecoin Annual Volume (Trillions USD)
export const PAYMENT_VOLUME_DATA = [
  { year: '2018', stablecoin: 0.0032, visa: 11.3, mastercard: 5.9 },
  { year: '2019', stablecoin: 0.25, visa: 11.7, mastercard: 6.4 },
  { year: '2020', stablecoin: 1.1, visa: 11.3, mastercard: 6.2 },
  { year: '2021', stablecoin: 6.7, visa: 13.0, mastercard: 7.4 },
  { year: '2022', stablecoin: 7.3, visa: 14.1, mastercard: 8.1 },
  { year: '2023', stablecoin: 6.9, visa: 14.8, mastercard: 8.9 },
  { year: '2024', stablecoin: 18.4, visa: 15.7, mastercard: 9.8 },
];

// Slide 15 Chart 2: Citi Global Insights Stablecoin Market Growth ($ Billions)
export const STABLECOIN_FORECAST_DATA = [
  { year: '2020', total: 28, cashShift: 28, liquidity: 0, cryptoBackbone: 0, label: '$28B' },
  { year: '2021', total: 167, cashShift: 167, liquidity: 0, cryptoBackbone: 0, label: '$167B' },
  { year: '2022', total: 138, cashShift: 138, liquidity: 0, cryptoBackbone: 0, label: '$138B' },
  { year: '2023', total: 130, cashShift: 130, liquidity: 0, cryptoBackbone: 0, label: '$130B' },
  { year: '2024', total: 204, cashShift: 204, liquidity: 0, cryptoBackbone: 0, label: '$204B' },
  { year: '2025', total: 282, cashShift: 282, liquidity: 0, cryptoBackbone: 0, label: '$282B' },
  { year: '2030F (Cơ sở)', total: 1868, cashShift: 648, liquidity: 518, cryptoBackbone: 702, label: '$1,9T' },
  { year: '2030F (Lạc quan)', total: 4000, cashShift: 1600, liquidity: 1300, cryptoBackbone: 1100, label: '$4,0T' },
];

// Slide 16: BCG & ADDX Asset Tokenization Estimates (Trillions USD & % Global GDP)
export const TOKENIZATION_BCG_DATA = [
  {
    year: '2022',
    gdpPct: 0.4,
    total: 0.31,
    otherFinancial: 0.12,
    homeEquity: 0.08,
    bonds: 0.03,
    funds: 0.02,
    otherEquity: 0.03,
    unlistedEquity: 0.01,
    listedEquity: 0.01,
    otherTokenizable: 0.01,
  },
  {
    year: '2023',
    gdpPct: 0.6,
    total: 0.6,
    otherFinancial: 0.22,
    homeEquity: 0.16,
    bonds: 0.06,
    funds: 0.03,
    otherEquity: 0.07,
    unlistedEquity: 0.02,
    listedEquity: 0.02,
    otherTokenizable: 0.02,
  },
  {
    year: '2024',
    gdpPct: 1.3,
    total: 1.5,
    otherFinancial: 0.48,
    homeEquity: 0.42,
    bonds: 0.15,
    funds: 0.07,
    otherEquity: 0.2,
    unlistedEquity: 0.06,
    listedEquity: 0.05,
    otherTokenizable: 0.07,
  },
  {
    year: '2025',
    gdpPct: 2.5,
    total: 3.1,
    otherFinancial: 0.85,
    homeEquity: 0.82,
    bonds: 0.32,
    funds: 0.14,
    otherEquity: 0.48,
    unlistedEquity: 0.14,
    listedEquity: 0.12,
    otherTokenizable: 0.23,
  },
  {
    year: '2026',
    gdpPct: 4.0,
    total: 5.2,
    otherFinancial: 1.25,
    homeEquity: 1.3,
    bonds: 0.52,
    funds: 0.22,
    otherEquity: 0.9,
    unlistedEquity: 0.26,
    listedEquity: 0.23,
    otherTokenizable: 0.52,
  },
  {
    year: '2027',
    gdpPct: 5.5,
    total: 7.6,
    otherFinancial: 1.65,
    homeEquity: 1.8,
    bonds: 0.65,
    funds: 0.28,
    otherEquity: 1.45,
    unlistedEquity: 0.42,
    listedEquity: 0.35,
    otherTokenizable: 1.0,
  },
  {
    year: '2028',
    gdpPct: 7.0,
    total: 10.2,
    otherFinancial: 2.1,
    homeEquity: 2.35,
    bonds: 0.72,
    funds: 0.32,
    otherEquity: 1.85,
    unlistedEquity: 0.52,
    listedEquity: 0.44,
    otherTokenizable: 1.9,
  },
  {
    year: '2029',
    gdpPct: 8.5,
    total: 13.0,
    otherFinancial: 2.55,
    homeEquity: 2.8,
    bonds: 0.76,
    funds: 0.36,
    otherEquity: 2.25,
    unlistedEquity: 0.62,
    listedEquity: 0.52,
    otherTokenizable: 3.14,
  },
  {
    year: '2030',
    gdpPct: 10.0,
    total: 16.1,
    otherFinancial: 3.0,
    homeEquity: 3.2,
    bonds: 0.8,
    funds: 0.4,
    otherEquity: 2.6,
    unlistedEquity: 0.7,
    listedEquity: 0.6,
    otherTokenizable: 4.8,
  },
];

export const GLOBAL_TREND_PILLARS = [
  {
    title: 'Chính sách & Dự trữ Quốc gia (Mỹ & Toàn cầu)',
    items: [
      {
        lead: 'Dự trữ Bitcoin chiến lược (3/2025 – 2026):',
        body: 'Mỹ công bố sắc lệnh hành pháp về Dự trữ Bitcoin chiến lược (Strategic Bitcoin Reserve) và Kho dự trữ tài sản kỹ thuật số quốc gia, thúc đẩy xu hướng sở hữu crypto cấp quốc gia.',
      },
      {
        lead: 'Đạo luật GENIUS Act (19/7/2025):',
        body: 'Đạo luật "Guiding and Establishing National Innovation for U.S. Stablecoins Act" thiết lập nền tảng pháp lý chính thức cho stablecoin thanh toán tại Mỹ.',
      },
      {
        lead: 'Sáng kiến "Project Crypto" (31/7/2025 – 2026):',
        body: 'SEC Mỹ công bố chiến lược hiện đại hóa quy định, thúc đẩy tích hợp blockchain sâu vào thị trường tài chính truyền thống.',
      },
    ],
  },
  {
    title: 'Pháp lý & Trung tâm Tài sản số (Châu Á & Quốc tế)',
    items: [
      {
        lead: 'Hồng Kông (HKMA):',
        body: 'Khung pháp lý toàn diện cho Stablecoin có hiệu lực từ 1/8/2025, cấp phép và giám sát các đơn vị phát hành, củng cố vị thế trung tâm tài sản số khu vực Châu Á.',
      },
      {
        lead: 'Pakistan Crypto Council (PCC – 3/2025):',
        body: 'Cơ quan nhà nước Pakistan giám sát và thúc đẩy công nghệ blockchain & tài sản kỹ thuật số, mời nhà sáng lập Binance (CZ) làm cố vấn chiến lược.',
      },
      {
        lead: 'Xu hướng pháp lý (2025 – 2026):',
        body: 'Liên minh Châu Âu (MiCA) và các khu vực lớn hoàn tất chuẩn hóa quy định quản lý, tạo hành lang an toàn cho tổ chức tài chính.',
      },
    ],
  },
  {
    title: 'Hạ tầng Thanh toán & Tài chính truyền thống',
    items: [
      {
        lead: 'Visa & MasterCard (5/2025 – 2026):',
        body: 'Hợp tác, tích hợp sâu với các mạng lưới Crypto mở rộng thanh toán trên toàn cầu với hơn 150 triệu đơn vị chấp nhận thẻ.',
      },
      {
        lead: 'Ứng dụng ngân hàng thương mại:',
        body: 'Các định chế tài chính lớn tích hợp lưu ký (custody), thanh toán đa chuỗi (cross-chain) và thử nghiệm tiền gửi mã hóa.',
      },
      {
        lead: 'Stablecoin làm trung gian:',
        body: 'Trở thành phương thức chuyển tiền và thanh toán thương mại xuyên biên giới tối ưu, cạnh tranh trực tiếp với hạ tầng truyền thống.',
      },
    ],
  },
  {
    title: 'Các xu hướng công nghệ chủ đạo đến 2026',
    items: [
      {
        lead: 'Stablecoins:',
        body: 'Đóng vai trò thiết yếu trong thanh toán, chiếm lĩnh thị trường kiều hối và giao dịch quốc tế.',
      },
      {
        lead: 'Tokenization (RWA):',
        body: 'Số hóa tài sản thực (trái phiếu chính phủ, bất động sản, quỹ tiền tệ) đạt quy mô bùng nổ.',
      },
      {
        lead: 'DePIN (Hạ tầng vật lý phi tập trung):',
        body: 'Kết nối hạ tầng phần cứng, GPU, năng lượng, viễn thông qua blockchain.',
      },
      {
        lead: 'Web3 / DeFi & Security:',
        body: 'Tài chính phi tập trung thế hệ mới, tích hợp mật mã học tiên tiến và giải pháp kháng lượng tử (Quantum-Resistant Computing).',
      },
    ],
  },
];

export const CONSENSUS_COMPARISON = [
  {
    name: 'Proof of Work (PoW)',
    usedBy: 'Bitcoin',
    finality: '~60 phút (6 khối)',
    throughput: '~7 TPS',
    energy: 'Rất cao (đào phần cứng ASIC)',
    bankSuitability: 'Không phù hợp vận hành nghiệp vụ lõi ngân hàng; chủ yếu dùng như tài sản lưu trữ giá trị / lưu ký (Custody).',
  },
  {
    name: 'Proof of Stake (PoS)',
    usedBy: 'Ethereum, Solana, Polkadot',
    finality: '0,4 giây – 12 phút',
    throughput: '30 – 4.000+ TPS',
    energy: 'Thấp (giảm >99,9% so với PoW)',
    bankSuitability: 'Phù hợp phát hành Stablecoin công khai, quỹ RWA token hóa (BlackRock BUIDL trên Ethereum) và thanh toán L2.',
  },
  {
    name: 'PBFT / Raft / QBFT (Permissioned)',
    usedBy: 'Hyperledger Fabric, R3 Corda, Kinexys, Contour',
    finality: 'Tức thời (<1–3 giây, không phân nhánh)',
    throughput: '1.000 – 10.000+ TPS',
    energy: 'Rất thấp (hạ tầng máy chủ tổ chức)',
    bankSuitability: 'Lựa chọn tối ưu cho liên minh ngân hàng (L/C số, Wholesale CBDC, thanh toán ngân quỹ 24/7 và eKYC liên ngân hàng).',
  },
];

export const STABLECOIN_RESERVE_MODELS = [
  {
    type: 'Bảo chứng bằng Tiền pháp định (Fiat-backed)',
    examples: 'USDC, USDT, PYUSD',
    collateral: '100% tiền mặt, tín phiếu Kho bạc Mỹ ngắn hạn (T-Bills) và Repo qua đêm.',
    riskProfile: 'Rủi ro công nghệ thấp; phụ thuộc kiểm toán dự trữ (Proof of Reserve) & giấy phép tổ chức phát hành (GENIUS Act, HKMA).',
  },
  {
    type: 'Bảo chứng bằng Hàng hóa / Vàng (Commodity-backed)',
    examples: 'PAXG, XAUt',
    collateral: 'Vàng vật chất chuẩn LBMA lưu ký trong kho bảo mật độc lập.',
    riskProfile: 'Phù hợp đa dạng hóa tài sản phòng hộ lạm phát, đòi hỏi giám định vật lý định kỳ và lưu ký minh bạch.',
  },
  {
    type: 'Bảo chứng vượt mức bằng Crypto (Crypto-collateralized)',
    examples: 'DAI / USDS',
    collateral: 'Tài sản số & RWA thế chấp vượt mức (thường >150%) trên Smart Contract.',
    riskProfile: 'Minh bạch 100% on-chain, nhưng chịu rủi ro biến động thanh lý khi thị trường giảm mạnh.',
  },
  {
    type: 'Thuật toán không tài sản đảm bảo (Algorithmic)',
    examples: 'Mô hình UST cũ (đã sụp đổ 2022)',
    collateral: 'Không có tài sản thực bảo chứng đầy đủ; dựa vào cơ chế cung–cầu token nội bộ.',
    riskProfile: 'Rủi ro mất neo (de-peg) cực cao — bị cấm hoặc hạn chế nghiêm ngặt trong hầu hết khung pháp lý (MiCA, GENIUS Act).',
  },
];

export const NQ05_COMPLIANCE_PILLARS = [
  {
    title: 'Kiểm soát cấp phép có chọn lọc',
    detail: 'Bộ Tài chính cấp phép tối đa 5 Tổ chức Cung cấp dịch vụ TSMH trong 5 năm thí điểm (2025–2030), yêu cầu năng lực tài chính, hạ tầng CNTT an toàn cấp độ cao và quy trình quản trị rủi ro chuẩn mực.',
  },
  {
    title: 'Tách bạch tài sản & Lưu ký an toàn',
    detail: 'Tài sản mã hóa của nhà đầu tư phải được hạch toán tách bạch hoàn toàn khỏi tài sản của tổ chức vận hành sàn, sử dụng ví lạnh/ví đa chữ ký và hạ tầng HSM/MPC đạt chuẩn quốc tế.',
  },
  {
    title: 'Kiểm soát dòng tiền VNĐ qua Ngân hàng được phép',
    detail: 'Nhà đầu tư nước ngoài bắt buộc mở và sử dụng tài khoản thanh toán VNĐ tại ngân hàng/chi nhánh ngân hàng nước ngoài được phép kinh doanh ngoại hối tại Việt Nam, đảm bảo kiểm soát ngoại hối chặt chẽ.',
  },
  {
    title: 'Tuân thủ AML/KYC & FATF Travel Rule',
    detail: 'Bắt buộc định danh 100% nhà đầu tư (eKYC), sàng lọc địa chỉ ví rủi ro (KYT – Know Your Transaction) và lưu trữ dữ liệu truy vết giao dịch phục vụ giám sát phòng chống rửa tiền.',
  },
];

export const BANKING_CASE_STUDIES = [
  {
    category: 'cross-border',
    categoryLabel: 'Chuyển tiền xuyên biên giới',
    institution: 'JPMorgan Chase (Kinexys / JPM Coin)',
    highlight: '>2,5–3 tỷ USD/ngày · Tích lũy >2,2 nghìn tỷ USD (2026)',
    techStack: 'Permissioned EVM (Quorum / Kinexys Digital Payments) · Tiền gửi mã hóa 1:1 USD/EUR',
    settlementSpeed: 'Tức thời 24/7 (<5 giây), hỗ trợ thanh toán theo điều kiện lập trình (Programmable Payments)',
    vnBankTakeaway: 'Gợi mở mô hình Tokenized Deposit (tiền gửi mã hóa nội bộ) cho tập đoàn lớn có nhiều chi nhánh/đối tác tại Việt Nam & ASEAN.',
    points: [
      'Nền tảng Onyx đổi tên thành Kinexys, xử lý khối lượng thanh toán tổ chức khổng lồ mỗi ngày.',
      'JPM Coin (1 JPM Coin = 1 USD/EUR) thanh toán xuyên biên giới tức thời 24/7 cho các tập đoàn đa quốc gia và ngân hàng lớn (Goldman Sachs, BNP Paribas, DBS, Siemens...).',
    ],
  },
  {
    category: 'cross-border',
    categoryLabel: 'Chuyển tiền xuyên biên giới',
    institution: 'Ripple & Ripple Payments (RippleNet)',
    highlight: '>400 tổ chức · >55 quốc gia · Giảm 40–60% chi phí',
    techStack: 'XRP Ledger (XRPL) · Mạng nhắn tin & thanh khoản theo nhu cầu (On-Demand Liquidity – ODL)',
    settlementSpeed: '3–5 giây thanh toán ròng, loại bỏ nhu cầu khóa vốn trước tại tài khoản Nostro/Vostro',
    vnBankTakeaway: 'TPBank đã tiên phong kết nối từ 2019 cho hành lang kiều hối Nhật Bản – Việt Nam; các NHTM có thể mở rộng sang hành lang Hàn Quốc, Đài Loan, Mỹ.',
    points: [
      'Kết nối hơn 400 tổ chức tài chính tại trên 55 quốc gia (Santander, Standard Chartered, SBI Remit...).',
      'Giải pháp On-Demand Liquidity (ODL) dùng XRP làm thanh khoản tức thời, cắt giảm 40–60% chi phí.',
      'Tại Việt Nam: TPBank tham gia từ 2019, mở rộng hành lang chuyển tiền Nhật Bản – Việt Nam.',
    ],
  },
  {
    category: 'cross-border',
    categoryLabel: 'Chuyển tiền xuyên biên giới',
    institution: 'Circle (USDC)',
    highlight: 'Hợp tác Visa, Mastercard, Stripe, Grab',
    techStack: 'Public Multi-chain (Ethereum, Solana, Base, Polygon) · CCTP (Cross-Chain Transfer Protocol)',
    settlementSpeed: 'Vài giây đến <1 phút, 100% bảo chứng tiền mặt & T-Bills ngắn hạn kiểm toán định kỳ',
    vnBankTakeaway: 'Khi hành lang pháp lý cho phép, kết nối cổng thanh toán thanh khoản USDC qua API giúp giảm chi phí kiều hối và thanh toán thương mại điện tử xuyên biên giới.',
    points: [
      'Mạng lưới thanh toán kiều hối và chuyển tiền xuyên biên giới toàn cầu dựa trên stablecoin USDC tuân thủ pháp lý.',
      'Tích hợp trực tiếp vào các cổng thanh toán truyền thống và siêu ứng dụng toàn cầu.',
    ],
  },
  {
    category: 'digital-banking',
    categoryLabel: 'Thanh toán & Ngân hàng số',
    institution: 'DBS Bank (DBS Token Services)',
    highlight: 'Xử lý <10 giây · Ra mắt 10/2024, mở rộng 2025–2026',
    techStack: 'Permissioned EVM tương thích Core Banking qua Open API · Smart Contract tự động',
    settlementSpeed: '<10 giây cho luồng ngân quỹ đa tiền tệ & giải ngân tự động theo điều kiện',
    vnBankTakeaway: 'Hình mẫu gần gũi nhất tại Đông Nam Á cho các NHTM Việt Nam: kết hợp ngân quỹ tập đoàn (Treasury Tokens) và điểm thưởng lập trình (Programmable Rewards).',
    points: [
      '3 sản phẩm cốt lõi: Treasury Tokens (giao dịch ngân quỹ đa tiền tệ 24/7), Conditional Payments (thanh toán có điều kiện qua hợp đồng thông minh), và Programmable Rewards (voucher số).',
      'Rút ngắn thời gian xử lý xuống dưới 10 giây, kết nối liên thông với Kinexys và các CBDC.',
    ],
  },
  {
    category: 'digital-banking',
    categoryLabel: 'Thanh toán & Ngân hàng số',
    institution: 'Ngân hàng Trung ương Thụy Sĩ (SNB – Dự án Helvetia)',
    highlight: 'Wholesale CBDC liên ngân hàng',
    techStack: 'SIX Digital Exchange (SDX) · Cơ chế Delivery-versus-Payment (DvP) nguyên tử bằng wCBDC',
    settlementSpeed: 'Thanh toán nguyên tử tức thời (Atomic T+0) giữa tiền NHTW và trái phiếu số',
    vnBankTakeaway: 'Minh chứng vai trò không thể thay thế của thanh toán liên ngân hàng bằng tiền ngân hàng trung ương bán buôn khi thị trường trái phiếu số hóa phát triển.',
    points: [
      'Ứng dụng thành công Wholesale CBDC trong thanh toán liên ngân hàng trên hạ tầng phân tán.',
      'Kết nối trực tiếp các định chế hàng đầu: UBS, Credit Suisse, Goldman Sachs, Citibank.',
    ],
  },
  {
    category: 'digital-banking',
    categoryLabel: 'Thanh toán & Ngân hàng số',
    institution: 'Mastercard, HSBC & Wells Fargo',
    highlight: 'Thanh toán Stablecoin/CBDC & Giao dịch ngoại hối FX',
    techStack: 'CipherTrace (Compliance/AML Analytics) & Mạng lưới thanh toán FX PvP (Payment-vs-Payment)',
    settlementSpeed: 'Đối soát & thanh toán ngoại hối đa tiền tệ theo thời gian thực, loại bỏ rủi ro Herstatt',
    vnBankTakeaway: 'Nhấn mạnh tầm quan trọng của công cụ giám sát giao dịch on-chain (KYT/AML) song hành cùng nghiệp vụ kinh doanh ngoại hối liên ngân hàng.',
    points: [
      'Mastercard mua lại CipherTrace để tăng cường tuân thủ, hỗ trợ thanh toán stablecoin & CBDC.',
      'HSBC & Wells Fargo ứng dụng blockchain để đối soát và thanh toán giao dịch ngoại hối (FX) song phương.',
    ],
  },
  {
    category: 'rwa',
    categoryLabel: 'Token hóa tài sản (RWA) & Trái phiếu số',
    institution: 'BlackRock BUIDL & Franklin Templeton FOBXX',
    highlight: 'Tổng quy mô >2,5 tỷ USD (đến 2026)',
    techStack: 'Chuẩn Token tuân thủ (Whitelist KYC on-chain) trên Ethereum, Polygon, Arbitrum, Avalanche',
    settlementSpeed: 'Tính lãi hàng ngày, phân phối cổ tức tự động on-chain & chuyển đổi tức thời sang USDC 24/7',
    vnBankTakeaway: 'Gợi ý mô hình phân phối chứng chỉ quỹ thị trường tiền tệ & trái phiếu kho bạc dưới dạng token cho khách hàng định chế và khách hàng ưu tiên (Private Banking).',
    points: [
      'Quỹ BUIDL (BlackRock phối hợp Securitize) và FOBXX (Franklin Templeton) dẫn đầu làn sóng quỹ token hóa.',
      'Token hóa trái phiếu kho bạc Mỹ, sinh lời trực tiếp hàng ngày dưới dạng token trên blockchain.',
    ],
  },
  {
    category: 'rwa',
    categoryLabel: 'Token hóa tài sản (RWA) & Trái phiếu số',
    institution: 'Trái phiếu xanh kỹ thuật số Hồng Kông (HKSAR)',
    highlight: '~765 triệu USD (6 tỷ HKD) đa tiền tệ',
    techStack: 'Nền tảng phát hành trái phiếu số (HSBC Orion) tích hợp hệ thống lưu ký trung tâm CMU',
    settlementSpeed: 'Rút ngắn chu kỳ thanh toán phát hành từ T+5 xuống T+1, minh bạch báo cáo ESG thời gian thực',
    vnBankTakeaway: 'Cơ hội trực tiếp cho BIDV và các ngân hàng tiên phong tài chính xanh phát hành Trái phiếu Xanh kỹ thuật số gắn với Trung tâm Tài chính Quốc tế TP.HCM / Đà Nẵng.',
    points: [
      'Chính quyền Hồng Kông phát hành thành công trái phiếu xanh kỹ thuật số đa tiền tệ (HKD, USD, EUR, RMB) trên blockchain.',
      'Tối ưu hóa quy trình phát hành, thanh toán gốc lãi và báo cáo ESG minh bạch.',
    ],
  },
  {
    category: 'rwa',
    categoryLabel: 'Token hóa tài sản (RWA) & Trái phiếu số',
    institution: 'Bất động sản phân mảnh (RealT)',
    highlight: 'Sở hữu phân mảnh · Cổ tức thuê nhà hàng tuần bằng USDC',
    techStack: 'Cấu trúc pháp nhân SPV/LLC + Token ERC-20 có danh sách trắng (KYC Whitelist) trên Gnosis/Ethereum',
    settlementSpeed: 'Phân chia cổ tức tiền thuê tự động hàng tuần qua Smart Contract với mức đầu tư từ $50',
    vnBankTakeaway: 'Cho thấy cấu trúc pháp lý SPV/ủy thác + lưu ký ngân hàng là chìa khóa để gắn chặt quyền sở hữu tài sản thực ngoài đời với token trên chuỗi khối.',
    points: [
      'Token hóa bất động sản thông qua pháp nhân LLC và RealToken trên blockchain.',
      'Cho phép nhà đầu tư sở hữu một phần bất động sản với vốn nhỏ và nhận tiền thuê hàng tuần bằng USDC.',
    ],
  },
];

export const VIETNAM_ADOPTION = [
  {
    pillar: 'Phân khúc Ngân hàng & Chuyển tiền',
    items: [
      {
        name: 'TPBank (2019)',
        detail: 'Tham gia mạng lưới RippleNet; triển khai chuyển tiền xuyên biên giới Việt Nam – Nhật Bản.',
      },
      {
        name: 'Big4 Ngân hàng (2020)',
        detail: 'Vietcombank, BIDV, VietinBank (3/4 Big4) thực hiện thành công giao dịch thư tín dụng (L/C) trên nền tảng Contour.',
      },
      {
        name: 'BIDV (Từ 2022)',
        detail: 'Triển khai blockchain trong ứng dụng tích điểm thưởng BIDV Membership Reward; thử nghiệm kết nối mạng lưới Voltron (HSBC, Standard Chartered...) và INN (JPMorgan Chase).',
      },
    ],
  },
  {
    pillar: 'Chứng khoán, Tập đoàn & Hạ tầng',
    items: [
      {
        name: 'TCBS',
        detail: 'Áp dụng công nghệ blockchain quản lý 100% trái phiếu và hệ thống điểm thưởng iXu trên nền tảng TCInvest.',
      },
      {
        name: 'One Mount x Techcombank (2025)',
        detail: 'Hợp tác thành lập 1Matrix (31/3/2025), dự kiến đầu tư 200–500 triệu USD xây dựng hạ tầng chuỗi khối Make in Viet Nam.',
      },
      {
        name: 'SSI x Tether, U2U Network, AWS (2025)',
        detail: 'Hợp tác chiến lược giữa các công ty thuộc SSI với Tether, U2U Network và AWS; U2U Network cam kết đồng hành phát triển hạ tầng Blockchain Layer-1 tại Việt Nam.',
      },
    ],
  },
  {
    pillar: 'Sáng kiến Toàn cầu & Sự kiện Hệ sinh thái',
    items: [
      {
        name: 'Binance (2025)',
        detail: 'Công bố sáng kiến "Blockchain for Vietnam" (17/7) cam kết tài trợ hơn 1 triệu USD, thúc đẩy Việt Nam trở thành trung tâm công nghệ blockchain và đổi mới sáng tạo khu vực.',
      },
      {
        name: 'Sự kiện Blockchain lớn (2025)',
        detail: 'Super Vietnam 2025 tổ chức tại Đà Nẵng (6/2025) thúc đẩy ứng dụng quy mô lớn; GM Việt Nam 2025 tổ chức tại Hà Nội (8/2025) quy tụ các chuyên gia, định chế và dự án toàn cầu.',
      },
    ],
  },
];

export const VIETNAM_POLICY_MILESTONES = [
  {
    code: 'Quyết định 1236/QĐ-TTg',
    title: 'Chiến lược quốc gia về Blockchain',
    desc: 'Xác lập tầm nhìn, mục tiêu phát triển hạ tầng và ứng dụng công nghệ chuỗi khối tại Việt Nam đến năm 2025, định hướng 2030.',
  },
  {
    code: 'Nghị quyết 57-NQ/TW',
    title: 'Xác định Blockchain là công nghệ chiến lược',
    desc: 'Nghị quyết của Bộ Chính trị về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia.',
  },
  {
    code: 'Luật Công nghiệp công nghệ số (2025)',
    title: 'Công nhận tài sản số, tài sản mã hóa',
    desc: 'Có hiệu lực từ 01/01/2026; chính thức định nghĩa và phân loại tài sản số, tài sản ảo và tài sản mã hóa trong hệ thống pháp luật.',
  },
  {
    code: 'Nghị quyết 05/2025/NQ-CP',
    title: 'Triển khai thí điểm thị trường tài sản mã hóa',
    desc: 'Có hiệu lực từ 09/09/2025 trong thời hạn 5 năm (2025–2030), gồm 6 chương, 19 điều và 9 biểu mẫu phụ lục.',
  },
  {
    code: 'Nghị quyết 222/2025/QH15',
    title: 'Thành lập Trung tâm tài chính quốc tế tại Việt Nam',
    desc: 'Xây dựng Trung tâm tài chính quốc tế tại TP.HCM (quy mô lớn) và Đà Nẵng (chuyên biệt về fintech, sandbox, tài chính xanh).',
  },
];

export const NQ05_ACTORS = [
  {
    id: 'mof',
    name: 'Bộ Tài chính',
    role: 'Cơ quan cấp phép & quản lý',
    connections: ['Cấp phép cho tối đa 5 Tổ chức Cung cấp dịch vụ tài sản mã hóa'],
    detail:
      'Đóng vai trò cơ quan đầu mối cấp phép, giám sát quá trình thí điểm thị trường tài sản mã hóa kéo dài 5 năm (9/9/2025 – 9/9/2030) theo Nghị quyết 05/2025/NQ-CP.',
  },
  {
    id: 'provider',
    name: 'Tổ chức Cung cấp dịch vụ TSMH',
    role: 'Đơn vị vận hành hạ tầng được cấp phép (Tối đa 5 tổ chức)',
    connections: [
      'Nhận giấy phép từ Bộ Tài chính',
      'Cung cấp Nền tảng phát hành TSMH và Sàn giao dịch TSMH',
      'Mở tài khoản & lưu ký tài sản cho Nhà đầu tư trong nước và nước ngoài',
    ],
    detail:
      'Trục trung tâm của hệ sinh thái thí điểm: vận hành đồng thời nền tảng phát hành, sàn giao dịch và cung cấp dịch vụ lưu ký tài sản mã hóa tuân thủ chặt chẽ.',
  },
  {
    id: 'issuer',
    name: 'Tổ chức Phát hành TSMH',
    role: 'Đơn vị tạo lập & chào bán tài sản mã hóa',
    connections: [
      'Sử dụng Nền tảng phát hành tài sản mã hóa',
      'Công bố thông tin tối thiểu trước 15 ngày chào bán',
      'Phát hành TSMH → Chào bán cho Nhà đầu tư nước ngoài & Niêm yết trên Sàn giao dịch',
    ],
    detail:
      'Thực hiện phát hành tài sản mã hóa gắn với tài sản thực/dự án hợp pháp thông qua nền tảng được cấp phép, đảm bảo minh bạch thông tin trước 15 ngày.',
  },
  {
    id: 'exchange',
    name: 'Sàn giao dịch & Nền tảng phát hành',
    role: 'Hạ tầng giao dịch & niêm yết tập trung',
    connections: [
      'Được cung cấp bởi Tổ chức Cung cấp dịch vụ TSMH',
      'Niêm yết TSMH từ Tổ chức phát hành',
      'Khớp lệnh giao dịch cho Nhà đầu tư trong nước và nước ngoài',
    ],
    detail:
      'Đảm bảo tính thanh khoản, minh bạch giá, khớp lệnh tập trung và tuân thủ các tiêu chuẩn an toàn thông tin, phòng chống rửa tiền (AML/KYC).',
  },
  {
    id: 'bank',
    name: 'Ngân hàng được phép',
    role: 'Ngân hàng & chi nhánh NH nước ngoài cung cấp dịch vụ ngoại hối tại VN',
    connections: ['Mở và quản lý Tài khoản thanh toán bằng VNĐ cho Nhà đầu tư nước ngoài'],
    detail:
      'Điểm chạm pháp lý trực tiếp của hệ thống ngân hàng thương mại Việt Nam: kiểm soát dòng tiền vào/ra hợp pháp bằng VNĐ, quản lý ngoại hối và đối soát thanh toán.',
  },
  {
    id: 'investors',
    name: 'Nhà đầu tư nước ngoài & trong nước',
    role: 'Chủ thể tham gia thị trường thí điểm',
    connections: [
      'Nhà đầu tư nước ngoài: Mở TK thanh toán VNĐ tại Ngân hàng được phép, nhận chào bán sơ cấp, mở TK & giao dịch trên Sàn',
      'Nhà đầu tư trong nước: Mở tài khoản, lưu ký tài sản tại Tổ chức cung cấp dịch vụ và giao dịch trên Sàn',
    ],
    detail:
      'Được bảo vệ quyền lợi trong khuôn khổ pháp lý thí điểm, giao dịch qua các đơn vị được Bộ Tài chính cấp phép thay vì thị trường tự do không kiểm soát.',
  },
];

export const INFRASTRUCTURE_LAYERS = [
  {
    level: 4,
    name: 'Layer 4: Ứng dụng Bề mặt (End-user interface)',
    focus: false,
    techStack: 'Chuỗi cung ứng, Metaverse, GameFi.',
    bankRole: 'Phối hợp hệ sinh thái đối tác, mở rộng điểm chạm trải nghiệm số cho khách hàng cuối.',
    color: '#334155',
  },
  {
    level: 3,
    name: 'Layer 3: Sản phẩm & Dịch vụ (Apps & Services)',
    focus: true,
    techStack: 'DeFi, Token hóa tài sản (RWA), Thanh toán, Cổng giao dịch.',
    bankRole: 'Phát hành Token RWA, Tài trợ thương mại (L/C số), Cổng thanh toán On/Off-ramp.',
    color: '#006B68',
  },
  {
    level: 2,
    name: 'Layer 2: Nền tảng & Tích hợp (Middleware)',
    focus: true,
    techStack: 'Ví lưu ký (Custody), Oracle, Bridge, API/SDK.',
    bankRole: 'Cung cấp dịch vụ Lưu ký (Custody) cấp độ tổ chức, eKYC, Cổng kết nối Open API.',
    color: '#B88414',
  },
  {
    level: 1,
    name: 'Layer 1: Nền tảng Hạ tầng (Infrastructure)',
    focus: false,
    techStack: 'Blockchain Layer 1 & 2 (Ethereum, Polygon), Validators, Nodes.',
    bankRole: 'Cung cấp hạ tầng mạng truyền thống (Cloud, trung tâm dữ liệu, Bảo mật hạ tầng).',
    color: '#475569',
  },
];

export const BANKING_USE_CASES = [
  {
    id: 'stablecoin',
    title: 'Phát hành Stablecoin',
    summary: 'Tạo lập và đưa vào lưu thông đồng tiền số ổn định giá trị.',
    points: [
      'Tạo và đưa vào lưu thông loại tiền điện tử có giá trị ổn định nhờ neo giá với tài sản thực (USD, vàng, tiền pháp định).',
      'Giảm thiểu biến động giá, tăng tính tin cậy cho các giao dịch và ứng dụng tài chính trên blockchain.',
    ],
  },
  {
    id: 'on-off-ramp',
    title: 'Dịch vụ On/Off Ramp',
    summary: 'Cầu nối chuyển đổi trực tiếp giữa tiền pháp định (Fiat) và Crypto.',
    points: [
      'Dịch vụ chuyển đổi (mua/bán) giữa Fiat (tiền pháp định như VND, USD, EUR) và Crypto (USDT, BTC, ETH...) và ngược lại.',
      'On-Ramp: Chuyển đổi Fiat → Crypto (Mua).',
      'Off-Ramp: Chuyển đổi Crypto → Fiat (Bán).',
    ],
  },
  {
    id: 'payment-gateway',
    title: 'Cổng thanh toán (Payment Gateway)',
    summary: 'Hạ tầng chấp nhận thanh toán tiền mã hóa cho doanh nghiệp.',
    points: [
      'Hệ thống cho phép doanh nghiệp chấp nhận thanh toán bằng tiền mã hóa (Bitcoin, Ethereum, USDT...) từ khách hàng.',
      'Xử lý giao dịch crypto-to-crypto hoặc chuyển đổi crypto sang fiat (tiền pháp định) nhanh chóng khi cần.',
    ],
  },
  {
    id: 'qr-pay',
    title: 'Thanh toán Crypto qua mã QR (Scan-to-Pay)',
    summary: 'Trải nghiệm quét mã QR thanh toán tại quầy và TMĐT.',
    points: [
      'Sử dụng mã QR để thực hiện giao dịch tiền điện tử nhanh chóng, an toàn và tiện lợi.',
      'Đơn giản hóa thanh toán trực tiếp tại quầy và thương mại điện tử, tối ưu hóa trải nghiệm người dùng.',
    ],
  },
  {
    id: 'tokenization',
    title: 'Token hóa tài sản (Asset Tokenization)',
    summary: 'Số hóa quyền sở hữu tài sản thực và tài sản tài chính lên chuỗi khối.',
    points: [
      'Quá trình chuyển đổi quyền sở hữu của một tài sản vật chất hoặc tài sản kỹ thuật số thành các token kỹ thuật số được lưu trữ trên blockchain.',
      'Tăng tính thanh khoản, chia nhỏ sở hữu, minh bạch hóa và tự động hóa quản lý tài sản.',
    ],
  },
  {
    id: 'other',
    title: 'Các bài toán ứng dụng khác',
    summary: 'Định danh số, tài chính xanh và quản trị chuỗi giá trị tài sản.',
    points: [
      'eKYC on Chain: Xác thực định danh điện tử phi tập trung, bảo mật và chia sẻ an toàn giữa các định chế.',
      'Quản lý tín chỉ Carbon: Token hóa, theo dõi và minh bạch hóa thị trường tín chỉ carbon.',
      'Quản lý tài sản (Asset Management): Giám sát, quản lý chuỗi giá trị tài sản số hóa trên blockchain.',
    ],
  },
];

export const RECOMMENDATIONS = [
  {
    num: '01',
    title: 'Pháp lý (Chờ hướng dẫn)',
    body: 'Khung pháp lý đã bắt đầu hình thành và đang hoàn thiện. Đây là thời điểm phù hợp để nghiên cứu và chuẩn bị nội lực, chờ hướng dẫn chi tiết từ cơ quan quản lý.',
  },
  {
    num: '02',
    title: 'Tiếp cận Thận trọng',
    body: 'Nên bắt đầu từ các dịch vụ có rủi ro thấp, tuân thủ chặt chẽ. Cung cấp Cổng thanh toán (Fiat Gateway) và tìm hiểu về Token hóa tài sản thực (RWA) trên cơ sở hạ tầng sẵn có.',
  },
  {
    num: '03',
    title: 'Hợp tác Chọn lọc',
    body: 'Chủ động hợp tác với các đối tác uy tín. Mở rộng Open API để kết nối an toàn giữa tài chính truyền thống (CeFi) và các giải pháp mới, tuân thủ đầy đủ quy định.',
  },
];

export const GLOSSARY_TERMS = [
  {
    term: 'Stablecoin',
    category: 'Tài sản số',
    definition:
      'Đồng tiền số được neo giá với tài sản ổn định như USD, Vàng, trái phiếu,... nhằm giữ giá không biến động (VD: USDT, USDC).',
  },
  {
    term: 'Token',
    category: 'Tài sản số',
    definition:
      'Tài sản số đại diện cho quyền sở hữu hoặc tiện ích, phát hành trên nền tảng blockchain (VD: Utility Token, Security Token, Governance Token, NFT, FT, RWA token, stablecoin/crypto...). Về bản chất, token thường không có blockchain riêng còn crypto/coin là đồng tiền gốc có blockchain riêng.',
  },
  {
    term: 'Tokenization',
    category: 'Tài sản số',
    definition: 'Quá trình chuyển đổi tài sản vật lý hoặc quyền sở hữu thành token trên blockchain.',
  },
  {
    term: 'RWA (Real World Asset)',
    category: 'Tài sản số',
    definition: 'Tài sản trong thế giới thực (như bất động sản, cổ phiếu, trái phiếu...) được đưa lên blockchain thông qua token hóa.',
  },
  {
    term: 'Mint (đúc/phát hành)',
    category: 'Cơ chế vận hành',
    definition: 'Quá trình tạo ra token mới và đưa chúng vào lưu thông (VD: phát hành stablecoin).',
  },
  {
    term: 'Redeem (thu hồi/quy đổi)',
    category: 'Cơ chế vận hành',
    definition: 'Hành động người dùng gửi lại token để đổi lấy tài sản thực, hoặc giá trị quy đổi tương ứng (VD: đổi USDT ra fiat).',
  },
  {
    term: 'Burn (đốt/hủy bỏ)',
    category: 'Cơ chế vận hành',
    definition: 'Quá trình hủy bỏ vĩnh viễn một lượng token, làm giảm tổng cung token đang lưu hành.',
  },
  {
    term: 'CEX (Centralized Exchange)',
    category: 'Sàn & Tài chính',
    definition: 'Sàn giao dịch tiền số tập trung do tổ chức quản lý, như Binance, Coinbase.',
  },
  {
    term: 'DEX (Decentralized Exchange)',
    category: 'Sàn & Tài chính',
    definition: 'Sàn giao dịch phi tập trung cho phép người dùng trao đổi token trực tiếp với nhau (ví dụ: Uniswap).',
  },
  {
    term: 'dApps (Decentralized Applications)',
    category: 'Hạ tầng & Công nghệ',
    definition: 'Ứng dụng phi tập trung hoạt động trên blockchain, không bị kiểm soát bởi một tổ chức duy nhất.',
  },
  {
    term: 'CeFi (Centralized Finance)',
    category: 'Sàn & Tài chính',
    definition: 'Hệ thống tài chính tập trung, nơi người dùng giao dịch qua tổ chức trung gian như sàn CEX hoặc ngân hàng.',
  },
  {
    term: 'DeFi (Decentralized Finance)',
    category: 'Sàn & Tài chính',
    definition: 'Hệ sinh thái tài chính phi tập trung, không cần trung gian, hoạt động tự động trên hợp đồng thông minh.',
  },
  {
    term: 'Web3',
    category: 'Hạ tầng & Công nghệ',
    definition:
      'Thế hệ internet mới dựa trên blockchain, nơi người dùng kiểm soát dữ liệu và danh tính của chính mình. Bao gồm toàn bộ hệ sinh thái: hạ tầng, định danh, dApps, CeFi, DeFi, CEX, DEX...',
  },
  {
    term: 'Smart Contract',
    category: 'Hạ tầng & Công nghệ',
    definition:
      'Hợp đồng thông minh là chương trình tự động thực thi các điều khoản đã được lập trình sẵn trên blockchain, không cần bên trung gian.',
  },
  {
    term: 'Custodian',
    category: 'Sàn & Tài chính',
    definition:
      'Bên lưu ký tài sản kỹ thuật số an toàn thay mặt người dùng để giám sát/quản lý các tài sản số (có thể là ngân hàng, tổ chức ví lưu ký...).',
  },
];

export const DISCUSSION_TOPICS = [
  {
    num: '01',
    question: 'Ngân hàng thương mại Việt Nam nên ưu tiên tham gia ở tầng nào trong chuỗi giá trị TSMH giai đoạn 2025–2030?',
    insight:
      'Theo mô hình phân lớp 4 tầng, Layer 2 (Lưu ký tổ chức Custody, eKYC, Open API) và Layer 3 (On/Off-ramp, tài trợ thương mại, phát hành Token RWA) là hai tầng trọng điểm phát huy tối đa uy tín pháp lý và hạ tầng sẵn có của NHTM.',
  },
  {
    num: '02',
    question: 'Nghị quyết 05/2025/NQ-CP mở ra vai trò trực tiếp nào cho các ngân hàng thương mại?',
    insight:
      'Trong giai đoạn thí điểm 5 năm (2025–2030), các ngân hàng được phép hoạt động ngoại hối trực tiếp cung cấp tài khoản thanh toán VNĐ cho nhà đầu tư nước ngoài, đồng thời có thể phối hợp lưu ký và kết nối thanh toán với tối đa 5 tổ chức cung cấp dịch vụ TSMH được Bộ Tài chính cấp phép.',
  },
  {
    num: '03',
    question: 'Làm thế nào cân bằng giữa đổi mới công nghệ (Stablecoin, RWA) và kiểm soát rủi ro tuân thủ (AML/KYC, Basel III)?',
    insight:
      'Triển khai theo lộ trình thận trọng: bắt đầu bằng Fiat Gateway rủi ro thấp, chuẩn hóa hạ tầng lưu ký khóa mật mã (KMS/HSM), xây dựng hệ thống đối soát song song On-chain/Off-chain và tuân thủ FATF Travel Rule ngay từ giai đoạn thiết kế.',
  },
  {
    num: '04',
    question: 'Sinh viên MIS & nhân sự CNTT ngân hàng cần chuẩn bị năng lực gì cho làn sóng Agentic AI và Blockchain?',
    insight:
      'Kết hợp tư duy nghiệp vụ tài chính – tuân thủ pháp lý với kiến trúc hệ thống lai (Hybrid dApp Architecture, Open API, Smart Contract, tích hợp AI tự chủ quy trình và an toàn bảo mật hậu lượng tử PQC).',
  },
];
