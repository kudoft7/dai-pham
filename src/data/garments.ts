export type GarmentCategory =
  | 'Áo khoác & Tailoring'
  | 'Di sản cách tân'
  | 'Đầm & Trang phục dạ hội'
  | 'Denim & Đồ dệt kim';

export type SilhouetteType =
  | 'aodai-slim'
  | 'tailored-blazer'
  | 'haori-drape'
  | 'long-overcoat'
  | 'pleated-dress'
  | 'work-knit-jacket';

export type RegionName = 'Châu Á' | 'Châu Âu' | 'Bắc Mỹ';

export interface FashionGarment {
  id: string;
  archiveCode: string;
  name: string;
  collectionNote: string;
  country: string;
  region: RegionName;
  category: GarmentCategory;
  designStyleTitle: string;
  designStyleDetail: string;
  silhouetteType: SilhouetteType;
  fitProfile: string;
  weightGrams: number;
  weightDisplay: string;
  fabricGsm: number;
  primaryMaterial: string;
  seasonality: string;
  eraNote: string;
  imagePath?: string;
  summary: string;
  craftHighlights: string[];
}

export const HERO_ATELIER_IMAGE =
  '/src/assets/images/hero_fashion_atelier_1796722685312.jpg';

export const FASHION_GARMENTS: FashionGarment[] = [
  {
    id: 'vn-ao-dai-lua',
    archiveCode: 'FAS-VN-01',
    name: 'Áo dài Lụa Tơ Tằm Cách Tân',
    collectionNote: 'Phom Raglan cổ đứng',
    country: 'Việt Nam',
    region: 'Châu Á',
    category: 'Di sản cách tân',
    designStyleTitle: 'Ôm gọn phần eo, tà xẻ cao rủ dọc kết hợp quần ống suông',
    designStyleDetail:
      'Cắt ráp tay raglan ôm vai mềm mại, cổ trụ thấp 2,5 cm viền tơ tương phản, hàng khuy bấm giấu kín dọc sườn và hai tà dài qua bắp chân.',
    silhouetteType: 'aodai-slim',
    fitProfile: 'Ôm dáng thanh mảnh',
    weightGrams: 420,
    weightDisplay: '420 g (0.42 kg)',
    fabricGsm: 135,
    primaryMaterial: 'Lụa jacquard tơ tằm Bảo Lộc 100%',
    seasonality: 'Xuân – Hè – Thu',
    eraNote: 'Đương đại',
    imagePath: '/src/assets/images/garment_vietnam_aodai_1796722685394.jpg',
    summary:
      'Mẫu áo dài cách tân giữ nguyên cấu trúc tôn dáng truyền thống của Việt Nam nhưng tinh giản họa tiết, nhấn vào độ rủ tự nhiên của lụa dệt mật độ cao.',
    craftHighlights: [
      'Trọng lượng siêu nhẹ chỉ 420 g cả bộ gồm áo và quần ống rộng',
      'Đường viền tay khâu lược ẩn tạo độ bay cho tà áo khi di chuyển',
      'Thích nghi khí hậu nhiệt đới ẩm nhờ độ thoáng khí của sợi tơ tự nhiên'
    ]
  },
  {
    id: 'fr-blazer-parisian',
    archiveCode: 'FAS-FR-02',
    name: 'Áo Vest Hai Hàng Khuy Parisian',
    collectionNote: 'Haute Couture Tailoring',
    country: 'Pháp',
    region: 'Châu Âu',
    category: 'Áo khoác & Tailoring',
    designStyleTitle: 'Vai dựng vuông sắc nét, ve nhọn cổ điển, chiết eo chữ X',
    designStyleDetail:
      'Kết cấu 6 khuy sừng hai hàng cân xứng, phần vai đệm mỏng nâng phom phẳng nhưng vẫn giữ nét nữ tính qua đường chiết ly dọc thân trước.',
    silhouetteType: 'tailored-blazer',
    fitProfile: 'Cấu trúc chiết eo',
    weightGrams: 790,
    weightDisplay: '790 g (0.79 kg)',
    fabricGsm: 310,
    primaryMaterial: 'Len Merino chải kỹ lót lụa Habotai',
    seasonality: 'Thu – Đông',
    eraNote: 'Kinh điển Paris',
    imagePath: '/src/assets/images/garment_france_blazer_1796722685194.jpg',
    summary:
      'Biểu tượng của phong cách may đo Le Smoking từ Paris, kết hợp kỹ thuật dựng canh tóc (full canvas) giúp thân áo đứng phom qua nhiều năm sử dụng.',
    craftHighlights: [
      'Ve áo nhọn (peak lapel) cắt liền một mảnh tạo cảm giác kéo dài thân trên',
      'Dựng canh tóc tự nhiên ở ngực áo thay vì ép keo cứng công nghiệp',
      'Trọng lượng 790 g phân bổ đều lên khung vai, không gây nặng cổ'
    ]
  },
  {
    id: 'jp-haori-denim',
    archiveCode: 'FAS-JP-03',
    name: 'Áo Khoác Haori Xếp Ly Kiến Trúc',
    collectionNote: 'Avant-Garde Okayama',
    country: 'Nhật Bản',
    region: 'Châu Á',
    category: 'Di sản cách tân',
    designStyleTitle: 'Dáng rộng không chiết ly, tay lỡ bản lớn, thân xếp nếp bất đối xứng',
    designStyleDetail:
      'Lấy cảm hứng từ áo khoác Haori truyền thống với nẹp cổ phẳng chạy dọc thân trước, dây buộc mảnh và các nếp gấp dọc lấy khối ở một bên vạt áo.',
    silhouetteType: 'haori-drape',
    fitProfile: 'Phom rộng (Oversized)',
    weightGrams: 920,
    weightDisplay: '920 g (0.92 kg)',
    fabricGsm: 390,
    primaryMaterial: 'Denim Selvedge nhuộm chàm tự nhiên 11.5 oz',
    seasonality: 'Bốn mùa',
    eraNote: 'Đương đại Tokyo',
    imagePath: '/src/assets/images/garment_japan_haori_1796722685776.jpg',
    summary:
      'Sự giao thoa giữa kỹ nghệ dệt denim thủ công vùng Okayama và tư duy tạo hình không gian thừa (Ma) của thời trang tiên phong Nhật Bản.',
    craftHighlights: [
      'Nếp xếp ly được ép nhiệt cố định trên nền vải denim sợi chàm dệt khung thoi',
      'Cấu trúc vai xuôi liền mạch phù hợp nhiều vóc dáng người mặc khác nhau',
      'Mặt trái giữ nguyên biên vải dệt thoi (selvedge) chống tưa mép tự nhiên'
    ]
  },
  {
    id: 'it-manto-cashmere',
    archiveCode: 'FAS-IT-04',
    name: 'Áo Choàng Cashmere Dáng Dài Milan',
    collectionNote: 'Sartoria Lombardy',
    country: 'Ý',
    region: 'Châu Âu',
    category: 'Áo khoác & Tailoring',
    designStyleTitle: 'Dáng măng tô suông qua gối, ve lật rộng mềm mại, cầu vai tự nhiên',
    designStyleDetail:
      'Áo choàng một hàng 3 khuy (3-roll-2), đường may viền mũi tay (pick stitching) dọc ve áo và túi ốp dáng mềm đặc trưng phong cách may đo miền Bắc Ý.',
    silhouetteType: 'long-overcoat',
    fitProfile: 'Suông dài thanh lịch',
    weightGrams: 1340,
    weightDisplay: '1.340 g (1.34 kg)',
    fabricGsm: 520,
    primaryMaterial: '100% Lông dê Cashmere dệt hai mặt (Double-face)',
    seasonality: 'Đông',
    eraNote: 'Thủ công Milan',
    imagePath: '/src/assets/images/garment_italy_coat_1796722687090.jpg',
    summary:
      'Đại diện cho tay nghề xử lý chất liệu xa xỉ của nước Ý: áo dài trùm gối nhưng chỉ nặng 1,34 kg nhờ kỹ thuật tách đôi lớp vải dệt hai mặt khâu hoàn toàn bằng tay.',
    craftHighlights: [
      'Không sử dụng lớp lót toàn thân nhờ mặt trong vải Cashmere mịn như nhung',
      'Cầu vai Spalla Camicia mềm mại giúp cử động tay linh hoạt khi lái xe hoặc đi bộ',
      'Giữ ấm vượt trội ở nhiệt độ dưới 5°C với trọng lượng nhẹ hơn 25% so với dạ ép'
    ]
  },
  {
    id: 'uk-suit-harris-tweed',
    archiveCode: 'FAS-UK-05',
    name: 'Bộ Suit Harris Tweed Savile Row',
    collectionNote: 'May đo Bespoke London',
    country: 'Anh',
    region: 'Châu Âu',
    category: 'Áo khoác & Tailoring',
    designStyleTitle: 'Vai dựng có độ rủ nhẹ, túi vé (ticket pocket) đặc trưng, quần hai ly',
    designStyleDetail:
      'Áo khoác 2 khuy họa tiết xương cá dệt từ len thô đảo Outer Hebrides, kết hợp quần cạp cao hai ly sâu và gấu lật chuẩn Anh quốc.',
    silhouetteType: 'tailored-blazer',
    fitProfile: 'Cân đối cổ điển',
    weightGrams: 1580,
    weightDisplay: '1.580 g (1.58 kg)',
    fabricGsm: 470,
    primaryMaterial: 'Len Harris Tweed dệt tay nhuộm thực vật',
    seasonality: 'Thu – Đông',
    eraNote: 'Di sản London',
    imagePath: '/src/assets/images/garment_uk_tweed_1796722686604.jpg',
    summary:
      'Bộ trang phục mang đậm bản sắc may đo Anh quốc, chế tác để chống chọi gió ẩm vùng sương mù với độ bền bề mặt gần như vĩnh cửu.',
    craftHighlights: [
      'Trọng lượng đầm tay 1,58 kg giúp nếp quần và thân áo đứng thẳng tự nhiên',
      'Túi phụ đựng vé tàu hỏa (ticket pocket) nằm phía trên túi hông phải',
      'Bề mặt len xù nhẹ có khả năng trượt nước mưa phùn tự nhiên'
    ]
  },
  {
    id: 'us-trucker-denim',
    archiveCode: 'FAS-US-06',
    name: 'Áo Khoác Denim Type III Workwear',
    collectionNote: 'Heritage Americana',
    country: 'Hoa Kỳ',
    region: 'Bắc Mỹ',
    category: 'Denim & Đồ dệt kim',
    designStyleTitle: 'Dáng hộp lửng ngang thắt lưng, hai đường chữ V trước ngực',
    designStyleDetail:
      'Áo khoác ngắn ngang hông với hai túi nắp nhọn trước ngực, đường chỉ đôi màu đồng chạy hình chữ V thuôn về gấu áo để tăng độ ôm gọn.',
    silhouetteType: 'work-knit-jacket',
    fitProfile: 'Dáng ngắn gọn (Boxy)',
    weightGrams: 980,
    weightDisplay: '980 g (0.98 kg)',
    fabricGsm: 475,
    primaryMaterial: 'Cotton Denim thô 14 oz dệt chéo 3x1',
    seasonality: 'Thu – Đông – Xuân',
    eraNote: 'Kinh điển Mỹ',
    summary:
      'Mẫu áo khoác lao động trứ danh của Hoa Kỳ ra đời từ thập niên 1960, tạo nên chuẩn mực toàn cầu cho trang phục denim đường phố và bảo hộ.',
    craftHighlights: [
      'Vải denim 14 oz dày dặn giúp áo tự tạo nếp gãy (fading) theo chuyển động cơ thể',
      'Khuy kim loại tán đinh đồng không gỉ chịu lực kéo cao',
      'Đai điều chỉnh hai bên eo sau giúp thu gọn phom áo khi mặc khoác ngoài'
    ]
  },
  {
    id: 'kr-hanbok-jeogori',
    archiveCode: 'FAS-KR-07',
    name: 'Bộ Jeogori & Váy Xòe Cách Tân',
    collectionNote: 'New Hanbok Seoul',
    country: 'Hàn Quốc',
    region: 'Châu Á',
    category: 'Di sản cách tân',
    designStyleTitle: 'Áo lửng vạt chéo thắt nơ (Goreum), chân váy xếp ly phồng cạp cao',
    designStyleDetail:
      'Thân áo ngắn ngang chân ngực với cổ chữ Y viền lụa trắng (Dongjeong), kết hợp chân váy dài qua gối dập ly nhuyễn tạo độ phồng nhẹ.',
    silhouetteType: 'pleated-dress',
    fitProfile: 'Eo cao xếp tầng',
    weightGrams: 540,
    weightDisplay: '540 g (0.54 kg)',
    fabricGsm: 165,
    primaryMaterial: 'Lụa Organza phối vải gai Ramie truyền thống',
    seasonality: 'Xuân – Hè – Thu',
    eraNote: 'Đương đại Seoul',
    summary:
      'Thiết kế tái diễn giải Hanbok cho nhịp sống đô thị Seoul: giữ nguyên tỷ lệ áo ngắn váy dài đặc trưng nhưng rút gọn lớp lót tùng để nhẹ nhàng hơn.',
    craftHighlights: [
      'Chất liệu gai Ramie tạo độ phồng tự nhiên mà không cần khung lót cứng',
      'Tổng trọng lượng 540 g nhẹ thoáng, thuận tiện mặc thường nhật hoặc dự tiệc',
      'Dây thắt lưng bản nhỏ điều chỉnh linh hoạt theo vòng eo'
    ]
  },
  {
    id: 'se-coat-minimalist',
    archiveCode: 'FAS-SE-08',
    name: 'Áo Khoác Len Tối Giản Bắc Âu',
    collectionNote: 'Scandinavian Minimalism',
    country: 'Thụy Điển',
    region: 'Châu Âu',
    category: 'Áo khoác & Tailoring',
    designStyleTitle: 'Phom chữ H thẳng tắp, khuy ẩn tối giản, túi xẻ chìm tinh gọn',
    designStyleDetail:
      'Loại bỏ hoàn toàn chi tiết thừa ở cầu vai và tay áo; cổ áo dựng gọn gàng với nẹp che khuy phẳng lì từ cổ xuống gấu.',
    silhouetteType: 'long-overcoat',
    fitProfile: 'Suông thẳng tối giản',
    weightGrams: 1180,
    weightDisplay: '1.180 g (1.18 kg)',
    fabricGsm: 440,
    primaryMaterial: 'Len cừu tái chế ép nỉ chống gió',
    seasonality: 'Thu – Đông',
    eraNote: 'Đương đại Stockholm',
    summary:
      'Hiện thân của thẩm mỹ tối giản Thụy Điển, tập trung vào tỷ lệ hình học sạch sẽ và khả năng chắn gió lạnh vùng biển Baltic.',
    craftHighlights: [
      'Cấu trúc khuy ẩn (concealed placket) tạo bề mặt liền mạch như một khối kiến trúc',
      'Mặt vải ép nỉ mật độ cao cản gió lạnh nhưng vẫn giữ trọng lượng ở mức 1,18 kg',
      'Túi sườn may giấu vào đường sườn thân áo'
    ]
  },
  {
    id: 'ie-aran-sweater',
    archiveCode: 'FAS-IE-09',
    name: 'Áo Len Dệt Thừng Thủ Công Aran',
    collectionNote: 'Quần đảo Aran',
    country: 'Ireland',
    region: 'Châu Âu',
    category: 'Denim & Đồ dệt kim',
    designStyleTitle: 'Cổ tròn gân dày, họa tiết vặn thừng nổi 3D toàn thân áo',
    designStyleDetail:
      'Dáng áo len cổ điển vai trễ nhẹ, bo gấu và bo tay bản rộng, bề mặt kết hợp mũi đan dây thừng, tổ ong và kim cương tạo độ dày xốp.',
    silhouetteType: 'work-knit-jacket',
    fitProfile: 'Thư giãn dày dặn',
    weightGrams: 860,
    weightDisplay: '860 g (0.86 kg)',
    fabricGsm: 560,
    primaryMaterial: '100% Len cừu nguyên chất chưa tẩy dầu lanolin',
    seasonality: 'Đông',
    eraNote: 'Truyền thống Đại Tây Dương',
    summary:
      'Trang phục dệt kim nổi tiếng của ngư dân vùng biển phía Tây Ireland, sử dụng hàm lượng dầu cừu tự nhiên giúp giữ ấm ngay cả khi gặp sương muối.',
    craftHighlights: [
      'Các mũi đan vặn thừng nổi chứa hàng ngàn túi khí giữ nhiệt tự nhiên',
      'Trọng lượng 860 g từ sợi len 5 lớp xe chặt, hạn chế xù lông',
      'Độ đàn hồi cao giúp áo giữ ấm cổ tay và thắt lưng hiệu quả'
    ]
  },
  {
    id: 'in-banarasi-sari',
    archiveCode: 'FAS-IN-10',
    name: 'Trang Phục Sari Lụa Banarasi Xếp Nếp',
    collectionNote: 'Dệt thủ công Varanasi',
    country: 'Ấn Độ',
    region: 'Châu Á',
    category: 'Đầm & Trang phục dạ hội',
    designStyleTitle: 'Váy quấn xếp ly trước bụng, dải choàng vai Pallu rủ dài thướt tha',
    designStyleDetail:
      'Gồm áo ngắn ôm sát (Blouse) và tấm lụa dài 5,5 m dệt hoa văn sợi kim tuyến Zari, được xếp nếp cố định trước eo rồi vắt chéo qua vai trái.',
    silhouetteType: 'pleated-dress',
    fitProfile: 'Quấn rủ linh hoạt',
    weightGrams: 680,
    weightDisplay: '680 g (0.68 kg)',
    fabricGsm: 190,
    primaryMaterial: 'Lụa Katan tơ tằm phối sợi chỉ kim loại Zari',
    seasonality: 'Lễ hội & Bốn mùa',
    eraNote: 'Di sản Varanasi',
    summary:
      'Tuyệt tác dệt thủ công của Ấn Độ không cần cắt may cầu kỳ trên tấm vải chính, tôn lên vẻ óng ánh của sợi tơ nhuộm tự nhiên và đường viền Zari.',
    craftHighlights: [
      'Tấm lụa dài 5,5 m nhưng tổng trọng lượng trang phục chỉ khoảng 680 g',
      'Hoa văn dệt gấm chìm nổi thực hiện trên khung cửi thủ công nhiều tuần lễ',
      'Phiên bản hiện đại may sẵn nếp ly cố định ở cạp giúp mặc nhanh trong 2 phút'
    ]
  },
  {
    id: 'de-parka-bauhaus',
    archiveCode: 'FAS-DE-11',
    name: 'Áo Khoác Kỹ Thuật Công Năng Bauhaus',
    collectionNote: 'Technical Outerwear Munich',
    country: 'Đức',
    region: 'Châu Âu',
    category: 'Áo khoác & Tailoring',
    designStyleTitle: 'Dáng Parka đuôi cá hình học, mũ trùm có vành định hình, đường dán ép nhiệt',
    designStyleDetail:
      'Thiết kế đề cao công năng thuần túy với hệ khóa kéo chống thấm hai chiều, tay áo cắt cong theo khớp khuỷu (articulated sleeves) và túi hộp cân đối.',
    silhouetteType: 'long-overcoat',
    fitProfile: 'Công thái học hiện đại',
    weightGrams: 740,
    weightDisplay: '740 g (0.74 kg)',
    fabricGsm: 215,
    primaryMaterial: 'Vải kỹ thuật màng 3 lớp chống thấm & thoáng khí',
    seasonality: 'Mưa – Thu – Đông',
    eraNote: 'Công năng đương đại',
    summary:
      'Đại diện cho tư duy thiết kế công nghiệp Đức trong thời trang: nhẹ, bền, chống chịu mưa gió khắc nghiệt nhưng giữ phom dáng sắc sảo.',
    craftHighlights: [
      'Toàn bộ đường may được ép băng dán chống nước 100% ở mặt trong',
      'Trọng lượng 740 g nhẹ hơn một nửa so với áo khoác dạ mùa đông truyền thống',
      'Cắt rập 3D vùng khuỷu tay giúp cử động không bị kéo gấu áo'
    ]
  },
  {
    id: 'es-flamenco-tiered',
    archiveCode: 'FAS-ES-12',
    name: 'Đầm Xếp Tầng Eo Ôm Andalusia',
    collectionNote: 'Atelier Seville',
    country: 'Tây Ban Nha',
    region: 'Châu Âu',
    category: 'Đầm & Trang phục dạ hội',
    designStyleTitle: 'Thân trên ôm sát tôn eo, chân váy xòe tầng bèo nhún bất đối xứng',
    designStyleDetail:
      'Cổ tim mở nhẹ kết hợp tay lỡ viền bèo đặc trưng miền Nam Tây Ban Nha; phần chân váy cắt xéo thớ vải (bias-cut) tạo độ tung bay theo từng bước chân.',
    silhouetteType: 'pleated-dress',
    fitProfile: 'Ôm thân trên, xòe tầng dưới',
    weightGrams: 610,
    weightDisplay: '610 g (0.61 kg)',
    fabricGsm: 175,
    primaryMaterial: 'Cotton Poplin định lượng cao phối lụa Taffeta',
    seasonality: 'Xuân – Hè',
    eraNote: 'Đương đại Seville',
    summary:
      'Chuyển hóa từ trang phục lễ hội Andalusia thành mẫu đầm dự tiệc đương đại, cân bằng giữa đường cắt tôn dáng phần trên và chuyển động sống động ở gấu váy.',
    craftHighlights: [
      'Cắt xéo canh vải 45 độ ở thân váy tạo độ sóng tự nhiên không cần gọng đỡ',
      'Trọng lượng 610 g tập trung ở tầng bèo dưới giúp váy giữ độ rủ ổn định ngoài trời gió',
      'Cotton Poplin giữ đứng phần cúp ngực và đường eo sắc nét'
    ]
  }
];
