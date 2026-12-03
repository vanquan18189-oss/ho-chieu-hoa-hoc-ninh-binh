import type { Cluster, Station } from '../types/station';

export const HERO_TRANG_AN_IMAGE = '/src/assets/images/hero_trang_an_1796056042369.jpg';

export const CLUSTERS: Cluster[] = [
  {
    id: 'cum-1',
    roman: 'CỤM I',
    name: 'MẬT MÃ CỦA VẬT CHẤT',
    subtitle: 'Hóa học vô cơ và khoáng vật',
    chemistryFocus: 'Giải mã cấu trúc khoáng vật, đá vôi karst, cân bằng ion nước và luyện kim cổ truyền.',
    accentColor: 'var(--cluster-1)',
    tintColor: 'var(--cluster-1-tint)',
    stationIds: ['01', '02', '03', '04'],
  },
  {
    id: 'cum-2',
    roman: 'CỤM II',
    name: 'MẬT MÃ CỦA CẤU TRÚC',
    subtitle: 'Hóa học cấu trúc và vật liệu',
    chemistryFocus: 'Khám phá đại phân tử sinh học protein, cellulose, tinh bột và mạng tinh thể ion muối biển.',
    accentColor: 'var(--cluster-2)',
    tintColor: 'var(--cluster-2-tint)',
    stationIds: ['05', '06', '07', '08'],
  },
  {
    id: 'cum-3',
    roman: 'CỤM III',
    name: 'MẬT MÃ CỦA SỰ CHUYỂN HÓA',
    subtitle: 'Hóa học ứng dụng và môi trường',
    chemistryFocus: 'Tìm hiểu quá trình lên men enzyme, hấp phụ sinh thái, quang hợp rừng nguyên sinh và nung gốm silicate.',
    accentColor: 'var(--cluster-3)',
    tintColor: 'var(--cluster-3-tint)',
    stationIds: ['09', '10', '11', '12'],
  },
];

export const STATIONS: Station[] = [
  {
    id: '01',
    code: '01',
    clusterId: 'cum-1',
    title: 'Núi Ngăm: Bí mật trong lòng đá',
    subtitle: 'Khoáng vật, SiO₂',
    address: 'Khu vực Núi Ngăm, tỉnh Ninh Bình',
    tagline: 'Mỗi viên đá là một kho tàng tri thức hóa học, lưu giữ những dấu ấn của thiên nhiên qua thời gian.',
    coverImage: '/images/tram-01-nui-ngam.jpg',
    intro: 'Nằm trên vùng đất Vụ Bản giàu truyền thống văn hóa, khu du lịch sinh thái Núi Ngăm sở hữu cảnh quan thiên nhiên đặc sắc với những sườn đồi xanh mát, rừng thông và dòng sông Sắt uốn lượn dưới chân núi. Với diện tích khoảng 15 ha, nơi đây là điểm đến kết hợp giữa du lịch sinh thái, nghỉ dưỡng, giáo dục trải nghiệm và khám phá văn hóa tâm linh. Núi Ngăm nằm gần quần thể di tích Phủ Dầy, gắn với các công trình tín ngưỡng như đền thờ Công chúa Xuân Hoa, đền Quan Lớn và Miếu Sơn Thần. Bên cạnh giá trị du lịch, cảnh quan đồi núi, đất đá và hệ sinh thái tại Núi Ngăm còn tạo điều kiện thuận lợi để tổ chức các hoạt động học tập ngoài trời, tìm hiểu địa chất, khoáng vật, quá trình phong hóa và bảo vệ môi trường tự nhiên.',
    stemValue: 'Từ việc quan sát đất, đá và các mẫu khoáng vật, học sinh có thể vận dụng kiến thức hóa học để tìm hiểu thành phần, cấu trúc, tính chất và ứng dụng của vật chất trong tự nhiên. Trong đó, silicon dioxide (SiO₂) được lựa chọn làm chất tiêu biểu để khám phá mối liên hệ giữa cấu tạo hóa học và tính chất của khoáng vật.',
    discoveryQuestion: 'Vì sao khoáng vật chứa SiO₂ lại có độ cứng cao và bền vững trước phong hóa tự nhiên?',
    chemistryTable: {
      headers: ['Nội dung', 'Kiến thức hóa học'],
      rows: [
        ['Tên chất', 'Silicon dioxide'],
        ['Công thức hóa học', 'SiO₂'],
        ['Phân loại', 'Oxide acid'],
        ['Khối lượng mol', '60,08 g/mol'],
        ['Số oxi hóa của Si', '+4'],
        ['Số oxi hóa của O', '−2'],
        ['Trạng thái', 'Chất rắn ở điều kiện thường'],
        ['Cấu trúc thạch anh', 'Mạng tinh thể cộng hóa trị'],
        ['Tính chất vật lý', 'Cứng, khó nóng chảy, rất ít tan trong nước'],
        ['Tính chất hóa học', 'Phản ứng với một số base và oxide base trong điều kiện thích hợp'],
        ['Ứng dụng', 'Sản xuất thủy tinh, gốm sứ, vật liệu xây dựng, vật liệu quang học'],
      ],
    },
    equations: [
      {
        id: '01-eq-1',
        title: 'Phản ứng với base (kiềm)',
        equation: 'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O',
        condition: 't°',
        explanation: 'Thể hiện tính chất oxide acid của SiO₂.',
      },
      {
        id: '01-eq-2',
        title: 'Phản ứng với muối carbonate',
        equation: 'SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂↑',
        condition: 't°',
        explanation: 'Phản ứng trong sản xuất thủy tinh.',
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '01-fc-1',
        front: 'Khoáng vật thạch anh có thành phần hóa học là gì?',
        back: 'Silicon dioxide (SiO₂).',
      },
      {
        id: '01-fc-2',
        front: 'Vì sao SiO₂ là oxide acid?',
        back: 'Vì có khả năng phản ứng với base hoặc oxide base trong điều kiện thích hợp tạo muối silicate.',
      },
      {
        id: '01-fc-3',
        front: 'SiO₂ được ứng dụng sản xuất những vật liệu nào?',
        back: 'Thủy tinh, gốm sứ và vật liệu xây dựng.',
      },
    ],
    quiz: [
      {
        id: '01-q-1',
        question: 'Thành phần hóa học của khoáng vật thạch anh là chất nào sau đây?',
        options: [
          'Calcium carbonate (CaCO₃)',
          'Silicon dioxide (SiO₂)',
          'Sodium chloride (NaCl)',
          'Calcium oxide (CaO)',
        ],
        correctIndex: 1,
        explanation:
          'Thạch anh là một dạng tinh thể của silicon dioxide (SiO₂). Đây là khoáng vật phổ biến trong tự nhiên.',
        points: 10,
      },
      {
        id: '01-q-2',
        question: 'Phản ứng nào sau đây thể hiện tính chất oxide acid của SiO₂?',
        options: [
          'Si + O₂ → SiO₂',
          'CaCO₃ → CaO + CO₂',
          'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O',
          '2Cu + O₂ → 2CuO',
        ],
        correctIndex: 2,
        explanation:
          'SiO₂ tác dụng với NaOH trong điều kiện thích hợp tạo muối sodium silicate và nước, thể hiện tính chất của oxide acid.',
        points: 10,
      },
      {
        id: '01-q-3',
        question:
          'Trong sản xuất thủy tinh, khi nung SiO₂ với Na₂CO₃ ở nhiệt độ cao, khí nào được giải phóng?',
        options: ['O₂', 'H₂', 'N₂', 'CO₂'],
        correctIndex: 3,
        explanation:
          'Phương trình: SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂↑. Khí thoát ra là carbon dioxide.',
        points: 10,
      },
    ],
    funFacts: [
      'Vì sao thạch anh có độ cứng cao? — Thạch anh có độ cứng 7 trên thang Mohs. Các nguyên tử silicon và oxygen liên kết với nhau tạo thành mạng không gian bền vững. Đây là ví dụ điển hình về mối liên hệ giữa cấu trúc vi mô và tính chất vĩ mô của vật chất.',
      'Thạch anh và thủy tinh khác nhau như thế nào? — Thạch anh có cấu trúc tinh thể với sự sắp xếp có trật tự dài hạn. Thủy tinh thông thường có cấu trúc vô định hình. Sự khác biệt về cấu trúc góp phần tạo nên những tính chất khác nhau của vật liệu.',
    ],
  },
  {
    id: '02',
    code: '02',
    clusterId: 'cum-1',
    title: 'Tràng An: Bí ẩn miền di sản đá vôi',
    subtitle: 'CaCO₃',
    address: 'Quần thể danh thắng Tràng An, tỉnh Ninh Bình',
    tagline: 'Hóa học kiến tạo kỳ quan – Thiên nhiên lưu giữ di sản.',
    coverImage: '/images/tram-02-trang-an.jpg',
    intro: 'Quần thể danh thắng Tràng An là di sản hỗn hợp văn hóa và thiên nhiên thế giới đầu tiên của Việt Nam và Đông Nam Á, được UNESCO công nhận ngày 25/6/2014. Tràng An nổi tiếng với hệ thống núi đá vôi hùng vĩ, những thung lũng ngập nước, hang động xuyên thủy và hệ sinh thái rừng nhiệt đới phong phú. Trải qua khoảng 5 triệu năm phát triển địa mạo, các quá trình hòa tan, phong hóa và xâm thực đã tạo nên cảnh quan karst đặc sắc. Quần thể di sản bao gồm ba khu vực chính: Cố đô Hoa Lư, khu danh thắng Tràng An – Tam Cốc – Bích Động và rừng đặc dụng Hoa Lư. Các di tích khảo cổ trong hang động còn ghi nhận dấu tích cư trú và thích nghi với môi trường của con người trong hơn 30.000 năm.',
    stemValue: 'Tràng An được ví như một phòng thí nghiệm hóa học khổng lồ của thiên nhiên. Những dãy núi đá vôi, hang động và hệ thống thạch nhũ là minh chứng sinh động cho các quá trình biến đổi vật chất diễn ra trong tự nhiên. Thông qua hành trình khám phá Tràng An, học sinh có thể vận dụng kiến thức về muối carbonate, phản ứng acid – muối, cân bằng hóa học và sự chuyển dịch cân bằng để giải thích quá trình hình thành cảnh quan địa chất độc đáo này.',
    discoveryQuestion: 'Vì sao nước mưa có thể chạm khắc nên hàng loạt hang động xuyên thủy và thạch nhũ kỳ vĩ trong lòng núi đá vôi Tràng An?',
    chemistryTable: {
      headers: ['Nội dung', 'Kiến thức hóa học'],
      rows: [
        ['Tên chất', 'Calcium carbonate'],
        ['Công thức hóa học', 'CaCO₃'],
        ['Phân loại', 'Muối carbonate'],
        ['Khối lượng mol', '100,09 g/mol'],
        ['Thành phần ion', 'Ca²⁺ và CO₃²⁻'],
        ['Trạng thái', 'Chất rắn ở điều kiện thường'],
        ['Tính tan', 'Rất ít tan trong nước'],
        ['Tính chất hóa học', 'Tác dụng với acid, bị nhiệt phân, hòa tan trong nước chứa CO₂'],
        ['Tồn tại trong tự nhiên', 'Đá vôi, đá phấn, đá hoa, vỏ trứng, vỏ sò'],
        ['Ứng dụng', 'Sản xuất xi măng, vôi, vật liệu xây dựng, xử lý đất chua'],
      ],
    },
    equations: [
      {
        id: '02-eq-1',
        title: 'Hòa tan đá vôi hình thành hang động',
        equation: 'CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻',
        explanation: 'Quá trình hòa tan đá vôi bởi nước chứa CO₂ góp phần hình thành hang động karst.',
      },
      {
        id: '02-eq-2',
        title: 'Kết tủa tạo thành thạch nhũ',
        equation: 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O',
        explanation: 'Khi CO₂ thoát ra, CaCO₃ kết tủa tích tụ dần tạo nên thạch nhũ.',
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: 'https://www.youtube.com/watch?v=e-YzucCS-dc',
    flashcards: [
      {
        id: '02-fc-1',
        front: 'Thành phần hóa học chủ yếu của đá vôi tại Tràng An là gì?',
        back: 'Calcium carbonate (CaCO₃), thường tồn tại dưới dạng khoáng vật calcite.',
      },
      {
        id: '02-fc-2',
        front: 'Phản ứng nào góp phần tạo nên hang động karst ở Tràng An?',
        back: 'Nước chứa CO₂ hòa tan đá vôi: CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻.',
      },
      {
        id: '02-fc-3',
        front: 'Thạch nhũ trên trần hang hình thành theo cơ chế nào?',
        back: 'Khi CO₂ thoát ra, cân bằng chuyển dịch tạo CaCO₃ kết tủa: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O.',
      },
    ],
    quiz: [
      {
        id: '02-q-1',
        question: 'Thành phần hóa học chủ yếu của đá vôi tại Tràng An là chất nào sau đây?',
        options: [
          'Silicon dioxide (SiO₂)',
          'Calcium carbonate (CaCO₃)',
          'Calcium oxide (CaO)',
          'Sodium carbonate (Na₂CO₃)',
        ],
        correctIndex: 1,
        explanation:
          'Calcium carbonate (CaCO₃) là thành phần chủ yếu của đá vôi, thường tồn tại dưới dạng khoáng vật calcite.',
        points: 10,
      },
      {
        id: '02-q-2',
        question:
          'Quá trình nào sau đây góp phần chủ yếu vào sự hình thành hang động trong vùng núi đá vôi Tràng An?',
        options: [
          'Đá vôi phản ứng với oxygen trong không khí.',
          'Đá vôi bị nhiệt phân dưới ánh sáng mặt trời.',
          'Đá vôi bị hòa tan bởi nước chứa carbon dioxide.',
          'Đá vôi phản ứng với nitrogen trong không khí.',
        ],
        correctIndex: 2,
        explanation:
          'Nước chứa CO₂ hòa tan calcium carbonate theo phản ứng: CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻. Quá trình kéo dài góp phần hình thành hang động karst.',
        points: 10,
      },
      {
        id: '02-q-3',
        question:
          'Khi nước chứa calcium hydrogencarbonate nhỏ xuống hang động và CO₂ thoát ra, hiện tượng nào có thể xảy ra?',
        options: [
          'Calcium carbonate kết tủa, góp phần hình thành thạch nhũ.',
          'Calcium oxide kết tủa, tạo thành vôi sống.',
          'Calcium carbonate bị phân hủy thành kim loại calcium.',
          'Sodium chloride kết tinh trên trần hang.',
        ],
        correctIndex: 0,
        explanation:
          'Khi CO₂ thoát ra, cân bằng có thể chuyển dịch theo chiều tạo CaCO₃ kết tủa: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. CaCO₃ tích tụ dần tạo thạch nhũ.',
        points: 10,
      },
    ],
    funFacts: [
      '01. Nhũ đá và măng đá khác nhau như thế nào? — Nhũ đá phát triển từ trần hang xuống, còn măng đá phát triển từ nền hang lên. Khi hai khối này gặp nhau, chúng có thể tạo thành cột đá tự nhiên. Quá trình này có thể kéo dài hàng nghìn năm hoặc lâu hơn.',
      '02. Vỏ trứng và núi đá vôi có điểm gì chung? — Thành phần chủ yếu của cả vỏ trứng và đá vôi đều là calcium carbonate. Khi cho vỏ trứng vào giấm ăn, phản ứng hóa học tạo ra khí CO₂.',
      '03. Mưa acid ảnh hưởng đến di sản đá vôi như thế nào? — Mưa có tính acid cao có thể thúc đẩy quá trình hòa tan calcium carbonate, gây phong hóa bề mặt đá và làm suy giảm độ bền của các công trình chứa đá vôi.',
    ],
  },
  {
    id: '03',
    code: '03',
    clusterId: 'cum-1',
    title: 'Tam Chúc: Giải mã bí mật của nước',
    subtitle: 'H₂O, pH, ion hòa tan',
    address: 'Quần thể du lịch Tam Chúc, tỉnh Ninh Bình',
    tagline: 'Hiểu từng giọt nước – Gìn giữ vẻ đẹp thiên nhiên.',
    coverImage: '/images/tram-03-tam-chuc.png',
    intro:
      'Quần thể du lịch Tam Chúc là một điểm đến văn hóa, tâm linh và sinh thái nổi bật của tỉnh Ninh Bình. Nơi đây sở hữu cảnh quan thiên nhiên hài hòa giữa núi đá vôi, hồ nước rộng lớn, thảm thực vật và các công trình kiến trúc Phật giáo.\n\nĐiểm nhấn của quần thể là hồ Tam Chúc với sáu ngọn núi nhỏ nhô lên giữa mặt nước, gắn với truyền thuyết dân gian Tiền Lục Nhạc – Hậu Thất Tinh. Mặt hồ xanh rộng, những dãy núi bao quanh và hệ sinh thái tự nhiên tạo nên không gian cảnh quan đặc sắc.\n\nKhông chỉ có giá trị về văn hóa, lịch sử và du lịch, Tam Chúc còn là địa điểm phù hợp để tổ chức các hoạt động giáo dục trải nghiệm liên quan đến hóa học nước, địa chất, hệ sinh thái thủy sinh và bảo vệ môi trường.',
    stemValue:
      'Thông qua việc tìm hiểu cảnh quan hồ Tam Chúc, học sinh có thể vận dụng kiến thức hóa học để giải thích cấu tạo và tính chất của nước, sự tồn tại của các ion hòa tan, ý nghĩa của chỉ số pH và ảnh hưởng của chất lượng nước đối với hệ sinh thái.\n\nTừ đó, học sinh hình thành ý thức bảo vệ nguồn nước, bảo tồn cảnh quan và phát triển du lịch bền vững.',
    discoveryQuestion:
      'Điều gì quyết định chất lượng nguồn nước hồ tự nhiên và vì sao chỉ số pH cùng các ion hòa tan lại ảnh hưởng trực tiếp đến hệ sinh thái thủy sinh?',
    chemistryTable: {
      headers: ['Nội dung', 'Kiến thức hóa học'],
      rows: [
        [
          'Phân tử nước (H₂O)',
          'Cấu tạo góc (104,5°), phân tử phân cực, tạo liên kết hydrogen; là dung môi tốt cho nhiều chất.',
        ],
        [
          'Khái niệm pH',
          'pH = −log[H⁺], biểu thị độ acid – base của dung dịch ở 25°C.',
        ],
        [
          'Thang pH (ở 25°C)',
          'pH < 7: môi trường acid | pH = 7: trung tính | pH > 7: môi trường base.',
        ],
        [
          'Các ion hòa tan phổ biến',
          'Cation: Na⁺, K⁺, Ca²⁺, Mg²⁺ | Anion: Cl⁻, SO₄²⁻, HCO₃⁻, NO₃⁻.',
        ],
        [
          'Độ cứng của nước',
          'Chủ yếu do sự có mặt của ion Ca²⁺ và Mg²⁺ trong nước tự nhiên.',
        ],
      ],
    },
    equations: [
      {
        id: '03-eq-1',
        title: 'Công thức xác định chỉ số pH',
        equation: 'pH = −log[H⁺]',
        explanation: 'Công thức xác định chỉ số pH của dung dịch loãng.',
      },
      {
        id: '03-eq-2',
        title: 'Tạo cặn khi đun nóng nước có tính cứng tạm thời',
        equation: 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O',
        condition: 't°',
        explanation:
          'Phản ứng tạo cặn trắng bám trong ấm khi đun nóng nước có tính cứng tạm thời.',
      },
    ],
    processSteps: [],
    infographics: [
      {
        id: '03-info-1',
        title:
          'Sơ đồ tư duy – Giải mã H₂O, pH và ion hòa tan (Liên môn: Hóa học – Sinh học – Địa lý – Giáo dục môi trường)',
        caption:
          'Chạm vào ảnh để phóng to và quan sát rõ sơ đồ liên môn về cấu tạo nước, chỉ số pH và các ion hòa tan.',
        imageUrl: '/assets/aistudio/tram03-sodo-nuoc_cc0ff343.jpg',
      },
      {
        id: '03-info-2',
        title: 'Thí nghiệm mở rộng: Chỉ thị màu pH từ bắp cải tím (Anthocyanin)',
        caption:
          'Chạm vào ảnh để phóng to dải đổi màu của sắc tố Anthocyanin khi nhận biết môi trường acid – trung tính – base.',
        imageUrl: '/assets/aistudio/tram03-bapcaitim_ad3885b2.jpg',
      },
    ],
    videoUrl: undefined,
    flashcards: [
      {
        id: '03-fc-1',
        front: 'Vì sao nước (H₂O) là dung môi hòa tan tốt nhiều chất?',
        back: 'Phân tử H₂O có cấu tạo góc (104,5°), phân cực và có khả năng tạo liên kết hydrogen.',
      },
      {
        id: '03-fc-2',
        front: 'Chỉ số pH ở 25°C cho biết điều gì về nguồn nước?',
        back: 'Đo độ acid – base: pH < 7 là môi trường acid, pH = 7 là trung tính, pH > 7 là môi trường base.',
      },
      {
        id: '03-fc-3',
        front: 'Dịch chiết bắp cải tím đổi màu như thế nào theo pH?',
        back: 'Chứa sắc tố anthocyanin: môi trường acid có màu đỏ/hồng, trung tính màu tím, môi trường base chuyển xanh lam – xanh lục.',
      },
    ],
    quiz: [
      {
        id: '03-q-1',
        question: 'Ở nhiệt độ 25°C, một mẫu nước có pH = 6 thuộc môi trường nào?',
        options: [
          'Môi trường trung tính.',
          'Môi trường acid.',
          'Môi trường base.',
          'Không xác định được môi trường.',
        ],
        correctIndex: 1,
        explanation:
          'Ở 25°C, dung dịch có pH < 7 thuộc môi trường acid, pH = 7 là môi trường trung tính và pH > 7 là môi trường base.',
        points: 10,
      },
      {
        id: '03-q-2',
        question:
          'Các ion nào sau đây là nguyên nhân chủ yếu gây ra độ cứng của nước tự nhiên?',
        options: ['Na⁺ và K⁺.', 'Cl⁻ và NO₃⁻.', 'Ca²⁺ và Mg²⁺.', 'H⁺ và OH⁻.'],
        correctIndex: 2,
        explanation:
          'Nước cứng là nước chứa nhiều ion Ca²⁺ và Mg²⁺ hòa tan từ đất đá trong tự nhiên.',
        points: 10,
      },
      {
        id: '03-q-3',
        question:
          'Khi đun nóng nước chứa calcium hydrogencarbonate, chất nào tạo thành cặn trắng bám trong ấm?',
        options: ['CaCO₃.', 'NaCl.', 'CaO.', 'CO₂.'],
        correctIndex: 0,
        explanation:
          'Khi đun nóng, Ca(HCO₃)₂ bị nhiệt phân theo phương trình: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O, tạo kết tủa trắng CaCO₃ bám vào thành ấm.',
        points: 10,
      },
    ],
    funFacts: [
      '01. Vì sao nước tự nhiên có khả năng dẫn điện? — Nước tinh khiết dẫn điện rất kém. Nước tự nhiên thường chứa các ion hòa tan như Na⁺, Ca²⁺, Mg²⁺ và Cl⁻. Sự chuyển động của các ion dưới tác dụng của điện trường tạo nên dòng điện trong dung dịch.',
      '02. Vì sao nước cứng làm xà phòng ít tạo bọt? — Các ion Ca²⁺ và Mg²⁺ phản ứng với anion của acid béo trong xà phòng, tạo thành muối ít tan. Điều này làm giảm lượng xà phòng có khả năng giặt rửa và tạo bọt.',
      '03. Vì sao một số hồ nước xuất hiện nhiều tảo xanh? — Khi nguồn nước dư thừa các chất dinh dưỡng chứa nitrogen và phosphorus, tảo có thể phát triển quá mức, gây hiện tượng phú dưỡng. Quá trình phân hủy sinh khối tảo có thể làm suy giảm lượng oxygen hòa tan, ảnh hưởng đến sinh vật thủy sinh.',
      '04. Cá lấy oxygen từ đâu để hô hấp? — Cá sử dụng oxygen hòa tan trong nước thông qua mang, không phải oxygen có trong liên kết hóa học của phân tử H₂O. Lượng oxygen hòa tan phụ thuộc vào nhiều yếu tố như nhiệt độ, sự trao đổi khí, quang hợp và hô hấp của sinh vật.',
      '05. Có thể sử dụng rau bắp cải tím để xác định môi trường acid — base không? — Bắp cải tím chứa sắc tố anthocyanin có khả năng thay đổi màu sắc theo pH. Dịch chiết bắp cải tím có thể được sử dụng như một chất chỉ thị tự nhiên, thân thiện và phù hợp với hoạt động trải nghiệm STEM.',
    ],
  },
  {
    id: '04',
    code: '04',
    clusterId: 'cum-1',
    title: 'Đúc đồng Tống Xá: Giải mã kim loại Cu và bí mật của hợp kim đồng',
    subtitle: 'Cu, hợp kim đồng',
    address: 'Làng nghề đúc đồng Tống Xá, tỉnh Ninh Bình',
    tagline: 'Hiểu bản chất kim loại – Khám phá bí mật hợp kim – Gìn giữ tinh hoa làng nghề Việt.',
    coverImage: '/images/tram04-duc-dong-tong-xa.jpg',
    intro:
      'Làng nghề đúc đồng Tống Xá thuộc vùng Ý Yên, Nam Định trước đây, nay thuộc tỉnh Ninh Bình. Đây là một trong những làng nghề đúc kim loại truyền thống lâu đời của vùng đồng bằng Bắc Bộ.\n\nTrải qua nhiều thế hệ, các nghệ nhân đã tích lũy kinh nghiệm lựa chọn nguyên liệu, phối trộn hợp kim, tạo khuôn, nấu chảy kim loại, rót khuôn và hoàn thiện sản phẩm.\n\nCác sản phẩm tiêu biểu gồm:\n• Tượng đồng, chuông đồng, trống đồng.\n• Đỉnh đồng, lư hương và đồ thờ mỹ nghệ.\n• Các công trình tượng đài và sản phẩm trang trí.\n• Chi tiết kim loại phục vụ sản xuất và đời sống.\n\nĐằng sau mỗi sản phẩm đúc đồng là sự kết hợp giữa kỹ thuật truyền thống và các nguyên lý khoa học về cấu tạo kim loại, thành phần hợp kim, sự chuyển thể và phản ứng oxi hóa – khử.',
    stemValue:
      'Từ thực tiễn chế tác tại làng nghề đúc đồng Tống Xá, học sinh liên hệ kiến thức về cấu tạo tinh thể kim loại, tính chất của đồng (Cu) và hợp kim, sự biến đổi trạng thái (nóng chảy – đông đặc) cũng như phản ứng oxi hóa – khử để giải thích bí quyết tạo nên độ bền, âm thanh và tính thẩm mỹ của sản phẩm.',
    discoveryQuestion:
      'Tại sao nghệ nhân không chỉ sử dụng đồng nguyên chất mà còn phối trộn đồng với những kim loại khác để tạo ra sản phẩm?',
    chemistryTable: {
      headers: ['Nội dung', 'Kiến thức hóa học'],
      rows: [
        [
          'Kí hiệu & nguyên tử khối Cu',
          'Kí hiệu hóa học: Cu; nguyên tử khối: 63,55.',
        ],
        [
          'Vị trí & cấu tạo nguyên tử Cu',
          'Ô số 29, chu kì 4, nhóm IB (nguyên tố d); cấu hình electron [Ar]3d¹⁰4s¹.',
        ],
        [
          'Đặc điểm mạng tinh thể & tính chất vật lý',
          'Mạng tinh thể lập phương tâm diện; kim loại dẻo, dẫn điện và dẫn nhiệt rất tốt, ánh kim đỏ đặc trưng.',
        ],
        [
          'Tính chất hóa học của Cu',
          'Tính khử trung bình – yếu; tác dụng với khí Cl₂, S, dung dịch HNO₃, H₂SO₄ đặc; khi nung nóng trong không khí tạo CuO màu đen.',
        ],
        [
          'Hợp kim đồng thiếc (Bronze)',
          'Hợp kim chủ yếu của Cu và Sn, thường dùng đúc chuông, tượng, đồ mỹ nghệ vì cứng hơn và dễ đúc hơn Cu nguyên chất.',
        ],
        [
          'Hợp kim đồng thau (Brass)',
          'Hợp kim chủ yếu của Cu và Zn, có màu vàng ánh kim đẹp, độ bền cơ học tốt.',
        ],
        [
          'Cơ chế tăng độ cứng của hợp kim',
          'Nguyên tử nguyên tố hợp kim làm biến dạng mạng tinh thể, cản trở chuyển động của lệch mạng.',
        ],
      ],
    },
    equations: [
      {
        id: '04-eq-1',
        title: 'Oxi hóa đồng khi nung nóng trong không khí',
        equation: '2Cu + O₂ → 2CuO',
        condition: 't°',
        explanation:
          'Khi nung nóng đồng trong không khí, bề mặt tạo lớp copper(II) oxide (CuO) màu đen.',
      },
      {
        id: '04-eq-2',
        title: 'Phản ứng của đồng với dung dịch H₂SO₄ đặc, nóng',
        equation: 'Cu + 2H₂SO₄ (đặc) → CuSO₄ + SO₂↑ + 2H₂O',
        condition: 't°',
        explanation: 'Phản ứng oxi hóa – khử đặc trưng của kim loại Cu.',
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: 'https://drive.google.com/file/d/13VaqZLlXpuFeUBugLHKk5EHfBC1mFTAZ/view?usp=drive_link',
    flashcards: [
      {
        id: '04-fc-1',
        front:
          'Hợp kim đồng thiếc (Bronze) dùng để đúc chuông, tượng có thành phần chủ yếu là gì?',
        back: 'Đồng (Cu) và Thiếc (Sn), thường có độ cứng cao hơn đồng nguyên chất.',
      },
      {
        id: '04-fc-2',
        front:
          'Khi nung nóng đồng trong không khí, chất màu đen tạo thành trên bề mặt là gì?',
        back: 'Copper(II) oxide (CuO) theo phản ứng: 2Cu + O₂ → 2CuO (t°).',
      },
      {
        id: '04-fc-3',
        front: 'Vì sao nhiều hợp kim đồng cứng hơn đồng nguyên chất?',
        back: 'Nguyên tử nguyên tố hợp kim làm biến dạng mạng tinh thể, cản trở sự trượt của lệch mạng.',
      },
    ],
    quiz: [
      {
        id: '04-q-1',
        question:
          'Hợp kim đồng thiếc dùng để đúc chuông, tượng có thành phần chủ yếu là gì?',
        options: ['Cu và Fe', 'Cu và Sn', 'Cu và Al', 'Cu và Zn'],
        correctIndex: 1,
        explanation:
          'Đồng thiếc (Bronze) là hợp kim chủ yếu của Cu và Sn, thường có độ cứng cao hơn đồng nguyên chất.',
        points: 10,
      },
      {
        id: '04-q-2',
        question:
          'Khi nung nóng đồng trong không khí, chất màu đen hình thành trên bề mặt có công thức là gì?',
        options: ['CuCl₂', 'CuSO₄', 'CuO', 'Cu(OH)₂'],
        correctIndex: 2,
        explanation:
          'Đồng phản ứng với oxygen khi đun nóng tạo CuO màu đen: 2Cu + O₂ → 2CuO.',
        points: 10,
      },
      {
        id: '04-q-3',
        question: 'Vì sao nhiều hợp kim đồng có độ cứng cao hơn đồng nguyên chất?',
        options: [
          'Nguyên tử nguyên tố hợp kim cản trở chuyển động của lệch mạng',
          'Hợp kim không chứa electron tự do',
          'Đồng bị chuyển hoàn toàn thành oxide',
          'Khối lượng nguyên tử Cu tăng lên',
        ],
        correctIndex: 0,
        explanation:
          'Các nguyên tử hợp kim có thể làm biến dạng mạng tinh thể, cản trở chuyển động của lệch mạng và làm tăng độ cứng.',
        points: 10,
      },
    ],
    funFacts: [
      'Tại sao tượng Nữ thần Tự do có màu xanh? — Bề mặt tượng được làm bằng đồng. Sau nhiều năm tiếp xúc với không khí và hơi ẩm, các phản ứng hóa học tạo ra lớp patina màu xanh. Lớp này có thể giúp hạn chế sự ăn mòn tiếp theo của kim loại.',
      'Bí mật của trống đồng Đông Sơn — Người Việt cổ đã biết sử dụng hợp kim đồng và kỹ thuật đúc tinh xảo từ hàng nghìn năm trước. Đây là minh chứng cho sự phát triển của kỹ thuật luyện kim trong lịch sử dân tộc.',
    ],
  },
  {
    id: '05',
    code: '05',
    clusterId: 'cum-2',
    title: 'Lụa Cổ Chất: Giải mã Protein – Bí mật hóa học trong sợi tơ tằm',
    subtitle: 'Protein',
    address: 'Làng nghề ươm tơ Cổ Chất, xã Ninh Giang, tỉnh Ninh Bình',
    tagline: 'Hiểu cấu trúc protein – Khám phá bí mật sợi tơ – Gìn giữ tinh hoa làng nghề Việt.',
    coverImage: '/images/tram05-lua-co-chat.jpg',
    intro:
      'Làng Cổ Chất thuộc xã Ninh Giang, tỉnh Ninh Bình. Đây là làng nghề ươm tơ truyền thống nổi tiếng của vùng đồng bằng Bắc Bộ, nằm bên dòng sông Ninh Cơ.\n\nQua nhiều thế hệ, người dân Cổ Chất đã gìn giữ nghề ươm tơ, biến những chiếc kén tằm nhỏ bé thành những sợi tơ óng ả, mềm mại, có giá trị kinh tế và văn hóa.\n\nĐiểm đặc biệt của làng nghề Cổ Chất là những bó tơ vàng, tơ trắng được phơi dưới ánh nắng, tạo nên một không gian làng nghề mang vẻ đẹp riêng của vùng quê Bắc Bộ.',
    stemValue:
      'Từ thực tiễn ươm tơ và dệt lụa tại Cổ Chất, học sinh kết nối kiến thức hóa học về cấu tạo protein từ các đơn vị α-amino acid, liên kết peptide (–CO–NH–), cấu trúc không gian (β-sheet, vùng ít trật tự) cũng như sự biến tính và thủy phân protein để giải thích các tính chất đặc trưng của sợi tơ tằm.',
    discoveryQuestion:
      'Vì sao một chiếc kén tằm nhỏ bé lại có thể tạo ra những sợi tơ vừa mềm mại, óng ánh vừa có độ bền cao?',
    chemistryTable: {
      title: 'Tính chất của protein trong sợi tơ tằm',
      headers: ['Tính chất', 'Giải thích khoa học'],
      rows: [
        [
          'Thành phần & cấu tạo protein',
          'Hợp chất cao phân tử gồm các đơn vị α-amino acid (H₂N–CH(R)–COOH) nối với nhau bằng liên kết peptide (–CO–NH–) tạo chuỗi polypeptide; tơ tằm gồm fibroin và sericin.',
        ],
        [
          'Độ bền kéo',
          'Liên quan đến cấu trúc β-sheet và sự định hướng của các chuỗi protein.',
        ],
        ['Mềm mại', 'Sợi mảnh, có các vùng cấu trúc ít trật tự hơn.'],
        [
          'Óng ánh',
          'Liên quan đến hình dạng tiết diện sợi và sự phản xạ ánh sáng.',
        ],
        [
          'Hút ẩm',
          'Protein chứa các nhóm phân cực có khả năng tương tác với nước.',
        ],
        [
          'Phản ứng màu biuret',
          'Protein tạo phức màu tím với Cu²⁺ trong môi trường kiềm.',
        ],
        [
          'Phản ứng thủy phân',
          'Liên kết peptide bị cắt trong điều kiện thích hợp.',
        ],
        [
          'Sự biến tính',
          'Cấu trúc không gian của protein có thể thay đổi dưới tác động của nhiệt độ, pH và hóa chất.',
        ],
      ],
    },
    equations: [
      {
        id: '05-eq-1',
        title: 'Công thức tổng quát của α-amino acid',
        equation: 'H₂N–CH(R)–COOH',
        explanation: 'Đơn vị cấu tạo cơ bản của phân tử protein.',
      },
      {
        id: '05-eq-2',
        title: 'Nhóm liên kết peptide trong chuỗi polypeptide',
        equation: '–CO–NH–',
        explanation: 'Liên kết hóa học nối các gốc α-amino acid với nhau.',
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '05-fc-1',
        front: 'Thành phần hóa học chủ yếu tạo nên sợi tơ tằm là gì?',
        back: 'Protein (chính là fibroin và sericin), cấu tạo từ các đơn vị α-amino acid liên kết bằng liên kết peptide.',
      },
      {
        id: '05-fc-2',
        front: 'Liên kết đặc trưng giữa các gốc amino acid trong protein là gì?',
        back: 'Liên kết peptide (–CO–NH–) nối các gốc α-amino acid trong chuỗi polypeptide.',
      },
      {
        id: '05-fc-3',
        front: 'Vì sao nước nóng giúp kéo tơ dễ dàng khi ươm tơ?',
        back: 'Nước nóng làm mềm lớp keo sericin bao quanh sợi fibroin, giúp tách và kéo sợi thuận lợi.',
      },
    ],
    quiz: [
      {
        id: '05-q-1',
        question: 'Thành phần hóa học chủ yếu tạo nên sợi tơ tằm là gì?',
        options: ['Cellulose', 'Tinh bột', 'Protein', 'Polyethylene'],
        correctIndex: 2,
        explanation:
          'Tơ tằm là vật liệu polymer thiên nhiên có thành phần chính là protein fibroin và sericin.',
        points: 10,
      },
      {
        id: '05-q-2',
        question:
          'Liên kết đặc trưng giữa các gốc amino acid trong phân tử protein là liên kết nào?',
        options: [
          'Liên kết peptide',
          'Liên kết glycoside',
          'Liên kết ester',
          'Liên kết ion',
        ],
        correctIndex: 0,
        explanation:
          'Các gốc amino acid liên kết với nhau bằng liên kết peptide –CO–NH–, tạo thành chuỗi polypeptide.',
        points: 10,
      },
      {
        id: '05-q-3',
        question: 'Tại sao nghệ nhân sử dụng nước nóng trong quá trình ươm tơ?',
        options: [
          'Để chuyển fibroin thành cellulose',
          'Để làm mềm lớp keo sericin, giúp kéo sợi dễ dàng',
          'Để làm nóng chảy hoàn toàn fibroin',
          'Để chuyển protein thành tinh bột',
        ],
        correctIndex: 1,
        explanation:
          'Nước nóng làm mềm lớp keo sericin bao quanh sợi fibroin, giúp tìm đầu sợi và kéo tơ thuận lợi.',
        points: 10,
      },
    ],
    funFacts: [
      'Vì sao lụa tơ tằm có vẻ đẹp óng ánh? — Tiết diện gần tam giác với các góc bo tròn của sợi fibroin giúp ánh sáng phản xạ theo nhiều hướng, tạo nên vẻ óng ánh tự nhiên.',
      'Tơ tằm và sợi bông khác nhau như thế nào? — Tơ tằm có bản chất là protein, trong khi sợi bông có thành phần chính là cellulose. Cả hai đều là polymer thiên nhiên nhưng khác nhau về cấu trúc hóa học.',
      'Tơ tằm còn được ứng dụng trong y học? — Fibroin đang được nghiên cứu để chế tạo vật liệu sinh học, màng hỗ trợ lành vết thương, hệ dẫn thuốc và vật liệu kỹ thuật mô nhờ những đặc tính sinh học và cơ học phù hợp.',
    ],
  },
  {
    id: '06',
    code: '06',
    clusterId: 'cum-2',
    title: 'Cói Kim Sơn: Giải mã Cellulose – Bí mật hóa học trong sợi cói',
    subtitle: 'Cellulose',
    address: 'Làng nghề cói Kim Sơn, tỉnh Ninh Bình',
    tagline: 'Từ phân tử cellulose đến sản phẩm thủ công xanh.',
    coverImage: '/assets/aistudio/tram06-thu-hoach-coi_96972659.jpg',
    intro:
      'Kim Sơn là vùng đất ven biển của tỉnh Ninh Bình, được hình thành và mở rộng qua quá trình bồi tụ phù sa, quai đê, lấn biển. Điều kiện đất đai và môi trường vùng ven biển thuận lợi cho sự phát triển của nghề trồng và chế biến cói.\n\nQua nhiều thế hệ, người dân Kim Sơn đã biến cây cói thành những sản phẩm thủ công có giá trị kinh tế, văn hóa và thẩm mỹ. Nghề cói không chỉ tạo sinh kế cho người dân mà còn góp phần phát triển du lịch làng nghề và xu hướng sử dụng vật liệu có nguồn gốc tự nhiên.',
    stemValue:
      'Từ thực tiễn trồng và chế biến cói tại Kim Sơn, học sinh vận dụng kiến thức về cấu trúc mạch polymer của cellulose (liên kết β-1,4-glycoside, các nhóm –OH tự do) và đối chiếu với tinh bột để giải thích mối liên hệ giữa cấu tạo hóa học, tính chất vật liệu và hướng phát triển sản phẩm thủ công xanh, bền vững.',
    discoveryQuestion:
      'Vì sao những thân cây cói nhỏ bé có thể tạo thành các sản phẩm vừa bền, vừa dẻo dai và có khả năng hút ẩm?',
    chemistryTable: {
      title: 'So sánh Cellulose và Tinh bột',
      headers: ['Tiêu chí', 'Tinh bột', 'Cellulose'],
      rows: [
        ['Công thức chung', '(C₆H₁₀O₅)ₙ', '(C₆H₁₀O₅)ₙ'],
        ['Đơn vị cấu tạo', 'α-glucose', 'β-glucose'],
        ['Liên kết', 'α-1,4 và α-1,6', 'β-1,4'],
        ['Cấu trúc', 'Mạch không nhánh hoặc phân nhánh', 'Mạch không phân nhánh'],
        ['Phản ứng với iodine', 'Màu xanh tím đặc trưng', 'Không tạo màu xanh tím'],
        ['Khả năng tiêu hóa ở người', 'Có', 'Không trực tiếp tiêu hóa được'],
        ['Vai trò ở thực vật', 'Dự trữ năng lượng', 'Tạo cấu trúc thành tế bào'],
      ],
    },
    equations: [
      {
        id: '06-eq-1',
        title: 'Phản ứng thủy phân cellulose thành glucose',
        equation: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆',
        condition: 'enzyme / xúc tác acid, t°',
        explanation: 'Phản ứng thủy phân cellulose thành glucose.',
      },
    ],
    processSteps: [
      {
        step: 1,
        title: 'Thu hoạch cói',
        description: 'Lựa chọn thân cói đạt độ dài và chất lượng phù hợp.',
      },
      {
        step: 2,
        title: 'Chẻ và phân loại cói',
        description: 'Tạo nguyên liệu có kích thước tương đối đồng đều.',
      },
      {
        step: 3,
        title: 'Phơi khô',
        description: 'Giảm độ ẩm, hạn chế nấm mốc và thuận lợi cho bảo quản.',
      },
      {
        step: 4,
        title: 'Nhuộm màu nếu cần',
        description: 'Sử dụng chất nhuộm phù hợp với vật liệu sợi thực vật.',
      },
      {
        step: 5,
        title: 'Dệt, đan và hoàn thiện',
        description:
          'Tạo hình sản phẩm dựa trên độ bền và khả năng uốn của sợi cói.',
      },
    ],
    gallery: [
      {
        id: '06-gal-1',
        title: '1. Thu hoạch cói xanh trên vùng đất ven biển Kim Sơn',
        caption:
          'Lựa chọn những thân cói đạt độ dài và hàm lượng cellulose ổn định phục vụ chế biến.',
        imageUrl: '/assets/aistudio/tram06-thu-hoach-coi_96972659.jpg',
      },
      {
        id: '06-gal-2',
        title: '2. Phơi khô và nhuộm màu sợi cói tự nhiên',
        caption:
          'Giảm độ ẩm để hạn chế nấm mốc và nhuộm màu phù hợp với cấu trúc nhóm –OH của sợi cellulose.',
        imageUrl: '/assets/aistudio/tram06-phoi-nhuom-soi-coi_88ab473e.jpg',
      },
      {
        id: '06-gal-3',
        title: '3. Dệt chiếu cói truyền thống trên khung cửi gỗ',
        caption:
          'Đan xen các sợi cói bền dẻo, khai thác tính bền cơ học của mạch polymer β-glucose.',
        imageUrl: '/assets/aistudio/tram06-det-chieu-coi_91984369.jpg',
      },
      {
        id: '06-gal-4',
        title: '4. Sản phẩm thủ công xanh thân thiện môi trường',
        caption:
          'Giỏ, hộp và đồ dùng từ sợi cói tự nhiên có khả năng phân hủy sinh học, góp phần thay thế đồ nhựa dùng một lần.',
        imageUrl: '/assets/aistudio/tram06-san-pham-coi-xanh_4f908b57.jpg',
      },
    ],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '06-fc-1',
        front: 'Cellulose có công thức gì?',
        back: '(C₆H₁₀O₅)ₙ; polymer thiên nhiên cấu tạo từ các mắt xích β-glucose.',
      },
      {
        id: '06-fc-2',
        front: 'Liên kết nào nối các mắt xích trong cellulose?',
        back: 'Liên kết β-1,4-glycoside, tạo nên chuỗi mạch không phân nhánh.',
      },
      {
        id: '06-fc-3',
        front: 'Vì sao sợi cói có khả năng hút ẩm?',
        back: 'Nhóm –OH tương tác với nước; cấu trúc xốp của mô sợi cũng góp phần.',
      },
    ],
    quiz: [
      {
        id: '06-q-1',
        question: 'Thành phần polymer cấu trúc đặc trưng của cây cói là gì?',
        options: ['Protein', 'Cellulose', 'Polyethylene', 'Tinh bột'],
        correctIndex: 1,
        explanation:
          'Thành tế bào thực vật và sợi cói có thành phần polymer cấu trúc đặc trưng là cellulose.',
        points: 10,
      },
      {
        id: '06-q-2',
        question: 'Các mắt xích trong cellulose liên kết với nhau bằng liên kết nào?',
        options: ['Peptide', 'Ester', 'α-1,4-glycoside', 'β-1,4-glycoside'],
        correctIndex: 3,
        explanation:
          'Các đơn vị β-glucose trong cellulose liên kết với nhau chủ yếu qua liên kết β-1,4-glycoside tạo mạch không phân nhánh.',
        points: 10,
      },
      {
        id: '06-q-3',
        question: 'Nhóm chức nào góp phần tạo khả năng hút ẩm của cellulose?',
        options: ['–OH', '–CHO', '–COOH', '–NH₂'],
        correctIndex: 0,
        explanation:
          'Các nhóm hydroxyl (–OH) phân cực trên mạch cellulose có thể tương tác với phân tử nước, góp phần tạo khả năng hút ẩm.',
        points: 10,
      },
    ],
    funFacts: [
      'Vì sao bò tiêu hóa được cellulose còn con người thì không? — Con người không có enzyme cellulase để trực tiếp tiêu hóa cellulose. Trong hệ tiêu hóa của bò có các vi sinh vật cộng sinh giúp phân giải cellulose.',
      'Sản phẩm cói có thể thay thế đồ nhựa? — Túi, giỏ và hộp cói có thể thay thế một số sản phẩm nhựa. Cellulose có khả năng phân hủy sinh học trong điều kiện thích hợp.',
      'Cellulose còn là vật liệu của tương lai? — Nanocellulose đang được nghiên cứu để chế tạo bao bì sinh học, màng lọc, vật liệu composite và các sản phẩm thân thiện hơn với môi trường.',
    ],
  },
  {
    id: '07',
    code: '07',
    clusterId: 'cum-2',
    title: 'Hạt gạo quê hương: Giải mã tinh bột – Bí mật hóa học trong hạt ngọc trời',
    subtitle: 'Tinh bột',
    address: 'Vùng đồng bằng sông Hồng, tỉnh Ninh Bình (gạo tám thơm Hải Hậu, gạo nếp, gạo tẻ)',
    tagline:
      'Hiểu bản chất tinh bột – Trân trọng từng hạt gạo – Gìn giữ giá trị quê hương – Hướng tới nền nông nghiệp xanh và bền vững.',
    coverImage: '/images/tram-07-dong-bang-song-hong.jpg',
    intro:
      'Ninh Bình nằm trong vùng đồng bằng sông Hồng, có điều kiện đất đai, khí hậu và nguồn nước thuận lợi cho sản xuất lúa gạo. Nghề trồng lúa nước từ lâu gắn liền với đời sống, văn hóa và sinh kế của người dân. Tiêu biểu là gạo tám thơm Hải Hậu, gạo nếp, gạo tẻ và các sản phẩm như bánh cuốn, bánh đa, bún, phở, bánh chưng.\n\nTrong 100 g gạo trắng chưa nấu, thành phần minh họa gồm khoảng 80 g carbohydrate (chủ yếu là tinh bột), 12 g nước, 7 g protein và 1 g lipid cùng các thành phần khác (số liệu làm tròn, thay đổi theo giống và độ ẩm). Tinh bột là chất rắn, thường màu trắng, không tan trong nước lạnh; khi đun nóng với nước, hạt tinh bột trương nở và tạo hồ.',
    stemValue:
      'Từ hạt gạo quê hương và các sản phẩm ẩm thực truyền thống, học sinh vận dụng kiến thức về cấu tạo polysaccharide của tinh bột (amylose và amylopectin từ các gốc α-glucose), phản ứng màu với iodine, phản ứng thủy phân và quá trình quang hợp để giải thích tính chất của gạo nếp – gạo tẻ, quá trình tiêu hóa và hướng phát triển nông nghiệp xanh, tận dụng phụ phẩm rơm rạ, vỏ trấu.',
    discoveryQuestion:
      'Vì sao cơm nếp dẻo hơn cơm tẻ? Vì sao nhai cơm lâu lại thấy ngọt?',
    chemistryTable: {
      title: 'So sánh Amylose và Amylopectin',
      headers: ['Tiêu chí', 'Amylose', 'Amylopectin'],
      rows: [
        ['Đơn vị cấu tạo', 'α-glucose', 'α-glucose'],
        ['Cấu trúc mạch', 'Chủ yếu không phân nhánh', 'Phân nhánh'],
        [
          'Liên kết glycoside',
          'α-1,4-glycoside',
          'α-1,4 và α-1,6-glycoside',
        ],
        ['Màu với iodine', 'Xanh lam đậm', 'Tím đỏ hoặc nâu đỏ'],
        ['Ảnh hưởng đến cơm', 'Cơm thường ít dính hơn', 'Góp phần tạo độ dẻo, dính'],
      ],
    },
    equations: [
      {
        id: '07-eq-1',
        title: 'Quang hợp tạo glucose và tích lũy tinh bột',
        equation: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
        condition: 'ánh sáng, diệp lục',
        explanation:
          'Quang hợp tạo glucose, chuyển hóa và tích lũy dưới dạng tinh bột (C₆H₁₀O₅)ₙ trong hạt.',
      },
      {
        id: '07-eq-2',
        title: 'Phản ứng thủy phân tinh bột',
        equation: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆',
        condition: 'xúc tác acid, t° hoặc enzyme',
        explanation:
          'Thủy phân tinh bột tạo glucose; trong cơ thể tinh bột chuyển hóa qua dextrin, maltose thành glucose cung cấp năng lượng.',
      },
    ],
    processSteps: [],
    gallery: [
      {
        id: '07-gal-1',
        title: '1. Cánh đồng lúa chín và bông lúa vùng đồng bằng',
        caption:
          'Quá trình quang hợp tích lũy carbohydrate dưới dạng tinh bột trong hạt lúa chín vàng.',
        imageUrl: '/assets/aistudio/tram07-canh-dong-lua-chin__1__dcd05ac9.jpg',
      },
      {
        id: '07-gal-2',
        title: '2. Hạt gạo trắng và bông lúa đặc sản',
        caption:
          'Hạt gạo chứa hàm lượng lớn tinh bột (chủ yếu là amylose và amylopectin) – nguồn năng lượng cốt lõi.',
        imageUrl: '/assets/aistudio/tram07-canh-dong-lua-chin__2__f50ef756.jpg',
      },
      {
        id: '07-gal-3',
        title: '3. Bát cơm nóng và quá trình hồ hóa tinh bột',
        caption:
          'Khi đun nóng với nước, hạt tinh bột trương nở tạo hồ; nhai lâu thấy vị ngọt nhẹ do thủy phân một phần thành maltose.',
        imageUrl: '/assets/aistudio/tram07-com-nong-tinh-bot_f236dc06.jpeg',
      },
      {
        id: '07-gal-4',
        title: '4. Các sản phẩm ẩm thực dẻo thơm từ gạo nếp và gạo tẻ',
        caption:
          'Hàm lượng amylopectin cao trong gạo nếp tạo độ dẻo, kết dính đặc trưng cho các món bánh truyền thống.',
        imageUrl: '/assets/aistudio/tram07-canh-dong-lua-chin__1__ca315696.png',
      },
    ],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '07-fc-1',
        front: 'Tinh bột được cấu tạo từ đơn vị nào?',
        back: 'Các gốc α-glucose liên kết glycoside tạo nên amylose và amylopectin, công thức chung (C₆H₁₀O₅)ₙ.',
      },
      {
        id: '07-fc-2',
        front: 'Vì sao gạo nếp dẻo hơn gạo tẻ?',
        back: 'Hàm lượng amylopectin cao góp phần tạo độ dẻo, dính khi nấu và hồ hóa.',
      },
      {
        id: '07-fc-3',
        front: 'Dùng chất nào nhận biết tinh bột?',
        back: 'Dung dịch iodine (Lugol) tạo màu xanh tím đặc trưng với tinh bột thông thường; đun nóng màu nhạt/mất, để nguội có thể trở lại.',
      },
    ],
    quiz: [
      {
        id: '07-q-1',
        question: 'Tinh bột được cấu tạo từ các gốc monosaccharide nào?',
        options: ['Fructose', 'β-glucose', 'α-glucose', 'Galactose'],
        correctIndex: 2,
        explanation:
          'Tinh bột là polysaccharide gồm các gốc α-glucose liên kết với nhau qua liên kết glycoside tạo amylose và amylopectin.',
        points: 10,
      },
      {
        id: '07-q-2',
        question: 'Thành phần nào góp phần tạo độ dẻo của gạo nếp?',
        options: ['Amylopectin', 'Cellulose', 'Protein', 'Amylose'],
        correctIndex: 0,
        explanation:
          'Gạo nếp có hàm lượng amylopectin cao; quá trình hồ hóa góp phần tạo độ dẻo, dính đặc trưng.',
        points: 10,
      },
      {
        id: '07-q-3',
        question:
          'Nhỏ iodine vào hồ tinh bột thông thường ở nhiệt độ phòng, hiện tượng là gì?',
        options: [
          'Kết tủa trắng',
          'Có khí thoát ra',
          'Màu đỏ gạch',
          'Màu xanh tím',
        ],
        correctIndex: 3,
        explanation:
          'Các tiểu phân polyiodide tương tác với cấu trúc xoắn của amylose tạo màu xanh tím hoặc xanh lam đậm.',
        points: 10,
      },
    ],
    funFacts: [
      'Nhai cơm lâu thấy ngọt — Enzyme amylase trong nước bọt thủy phân một phần tinh bột thành maltose và các carbohydrate nhỏ hơn, tạo vị ngọt nhẹ khi nhai kỹ.',
      'Bánh chưng làm từ gạo nếp — Amylopectin trong gạo nếp góp phần tạo khối dẻo, kết dính chặt chẽ khi nấu.',
      'Nhựa sinh học từ tinh bột — Tinh bột kết hợp glycerol có thể tạo màng sinh học thân thiện với môi trường.',
      'Tận dụng rơm rạ, vỏ trấu — Có thể sản xuất phân hữu cơ, vật liệu sinh học, nhiên liệu sinh khối và vật liệu hấp phụ, hướng tới nông nghiệp xanh bền vững.',
    ],
  },
  {
    id: '08',
    code: '08',
    clusterId: 'cum-2',
    title: 'Nghề muối vùng biển: Bí mật hóa học trong những hạt muối trắng',
    subtitle: 'NaCl, mạng tinh thể ion',
    address: 'Vùng ven biển (như cánh đồng muối Bạch Long, tỉnh Ninh Bình)',
    tagline: 'Từ giọt nước biển mặn mòi đến tinh thể muối trắng tinh khiết.',
    coverImage: '/assets/aistudio/muoi_8a470e50.jpg',
    intro:
      'Nghề làm muối là nét văn hóa lao động đặc trưng của cư dân ven biển. Tại nhiều vùng miền Bắc, diêm dân sử dụng phương pháp phơi cát để tăng nồng độ muối trong nước biển. Nước chạt được đưa lên sân kết tinh; dưới tác dụng của nắng và gió, nước bay hơi, tạo tinh thể muối trắng.\n\nTrong tinh thể sodium chloride (NaCl), các ion Na⁺ và Cl⁻ sắp xếp xen kẽ đều đặn trong mạng tinh thể lập phương nhờ lực hút tĩnh điện mạnh (liên kết ion), mỗi ion có 6 ion trái dấu gần nhất bao quanh (số phối trí 6 : 6).',
    stemValue:
      'Từ nghề làm muối truyền thống ven biển, học sinh kết nối kiến thức hóa học về liên kết ion, cấu trúc mạng tinh thể NaCl, tính tan, nhiệt độ nóng chảy (~801°C), tính dẫn điện của chất điện li/muối nóng chảy và quá trình bay hơi – kết tinh để hiểu cơ sở khoa học của nghề muối và ứng dụng thực tiễn.',
    discoveryQuestion:
      'Vì sao từ nước biển loãng, qua phơi cát và bay hơi nắng gió lại thu được những tinh thể muối kết tinh? Vì sao muối rắn không dẫn điện nhưng dung dịch muối hoặc muối nóng chảy lại dẫn điện?',
    chemistryTable: {
      title: 'Thành phần và tính chất của NaCl',
      headers: ['Đặc điểm', 'Nội dung'],
      rows: [
        ['Tên, công thức', 'Sodium chloride – NaCl'],
        ['Khối lượng mol', '58,44 g/mol'],
        [
          'Trạng thái',
          'Chất rắn kết tinh; tinh thể tinh khiết không màu, khối muối thường trắng.',
        ],
        ['Tính tan, nhiệt độ nóng chảy', 'Tan tốt trong nước; khoảng 801°C.'],
        [
          'Dẫn điện',
          'Dẫn điện khi nóng chảy hoặc hòa tan; không dẫn điện đáng kể khi rắn.',
        ],
      ],
    },
    equations: [
      {
        id: '08-eq-1',
        title: 'Sự phân li tạo ion linh động của NaCl',
        equation: 'NaCl(r) → Na⁺(aq) + Cl⁻(aq) (hoặc Na⁺ + Cl⁻ khi nóng chảy)',
        explanation:
          'Sự phân li thành các ion linh động giúp dung dịch muối hoặc muối nóng chảy dẫn được điện.',
      },
    ],
    processSteps: [
      {
        step: 1,
        title: 'Lấy nước biển',
        description:
          'Dẫn nguồn nước biển vào ruộng muối để chuẩn bị cho quá trình làm giàu muối.',
      },
      {
        step: 2,
        title: 'Phơi cát, thu nước chạt',
        description:
          'Áp dụng phương pháp phơi cát để tăng nồng độ muối trong nước biển và thu lấy nước chạt.',
      },
      {
        step: 3,
        title: 'Bay hơi, kết tinh',
        description:
          'Đưa nước chạt lên sân kết tinh; dưới tác dụng của nắng và gió, nước bay hơi tạo tinh thể muối trắng.',
      },
      {
        step: 4,
        title: 'Thu hoạch, làm ráo và bảo quản',
        description:
          'Thu gom tinh thể muối kết tinh, làm ráo nước và bảo quản sản phẩm.',
      },
    ],
    infographics: [],
    videoUrl: 'https://www.youtube.com/watch?v=PTEhfHhDeSI',
    flashcards: [
      {
        id: '08-fc-1',
        front: 'Thành phần chính của muối biển là gì?',
        back: 'Sodium chloride (NaCl), gồm các ion Na⁺ và Cl⁻ theo tỉ lệ 1 : 1 liên kết ion.',
      },
      {
        id: '08-fc-2',
        front: 'Các ion trong tinh thể NaCl sắp xếp như thế nào?',
        back: 'Sắp xếp xen kẽ trong mạng tinh thể; mỗi ion có 6 ion trái dấu gần nhất bao quanh.',
      },
      {
        id: '08-fc-3',
        front: 'Vì sao phơi nước biển thu được muối?',
        back: 'Nước bay hơi làm dung dịch bão hòa và tiếp tục cô đặc khiến NaCl kết tinh.',
      },
    ],
    quiz: [
      {
        id: '08-q-1',
        question: 'Liên kết chủ yếu trong tinh thể NaCl là gì?',
        options: [
          'Liên kết cộng hóa trị không phân cực',
          'Liên kết ion',
          'Liên kết hydrogen',
          'Liên kết kim loại',
        ],
        correctIndex: 1,
        explanation:
          'Lực hút tĩnh điện giữa các ion trái dấu Na⁺ và Cl⁻ tạo nên liên kết ion.',
        points: 10,
      },
      {
        id: '08-q-2',
        question: 'Mỗi ion Na⁺ có bao nhiêu ion Cl⁻ gần nhất bao quanh?',
        options: ['2 ion', '4 ion', '6 ion', '8 ion'],
        correctIndex: 2,
        explanation:
          'Mạng tinh thể NaCl có cấu trúc lập phương với số phối trí 6 : 6, mỗi ion được bao quanh bởi 6 ion trái dấu gần nhất.',
        points: 10,
      },
      {
        id: '08-q-3',
        question: 'Cơ sở khoa học của sản xuất muối từ nước biển là gì?',
        options: [
          'Phân hủy sodium chloride',
          'Phản ứng giữa sodium và chlorine',
          'Điện phân nước biển',
          'Bay hơi nước và kết tinh muối',
        ],
        correctIndex: 3,
        explanation:
          'Nước bay hơi làm dung dịch bão hòa và tiếp tục cô đặc, từ đó NaCl kết tinh.',
        points: 10,
      },
    ],
    funFacts: [
      'Tại sao hạt muối thường có hình lập phương? — Liên quan đến trật tự sắp xếp ion trong mạng tinh thể; điều kiện kết tinh có thể làm hình dạng thực tế thay đổi.',
      'Một lít nước biển chứa bao nhiêu muối? — Trung bình 1 kg nước biển đại dương chứa khoảng 35 g muối hòa tan, tương đương khoảng 36 g/lít nước biển điển hình; độ mặn thay đổi tùy khu vực.',
      'Muối iod khác muối thông thường thế nào? — Được bổ sung hợp chất chứa iodine, thường là potassium iodate (KIO₃) hoặc potassium iodide (KI), góp phần phòng ngừa rối loạn do thiếu iodine.',
      'Có thể tự nuôi tinh thể muối không? — Hòa tan muối đến gần bão hòa, lọc cặn, để bay hơi từ từ ở nơi sạch sẽ và quan sát tinh thể phát triển.',
    ],
  },
  {
    id: '09',
    code: '09',
    clusterId: 'cum-3',
    title: 'Nước mắm truyền thống: Từ cá và muối biển đến hương vị di sản',
    subtitle: 'Enzyme, amino acid',
    address: 'Vùng ven biển (nghề làm nước mắm truyền thống)',
    tagline:
      'Từ cá và muối biển, enzyme góp phần tạo nên hương vị truyền thống – hóa học hiện diện trong từng giọt nước mắm.',
    coverImage: '/images/tram09-nuoc-mam-truyen-thong.jpg',
    intro:
      'Nghề làm nước mắm gắn với đời sống cư dân ven biển. Cá được trộn với muối, ủ chượp trong thời gian thích hợp rồi thu dịch mắm, lọc và hoàn thiện sản phẩm.\n\nTrong quá trình ủ, enzyme có sẵn trong cá và enzyme của một số vi sinh vật thích nghi với môi trường mặn góp phần phân giải protein, tạo nên vị và hương đặc trưng. Protein là hợp chất cao phân tử gồm các gốc α-amino acid liên kết qua liên kết peptide (–CO–NH–), công thức chung của nhiều α-amino acid là H₂N–CH(R)–COOH.',
    stemValue:
      'Từ nghề làm nước mắm truyền thống, học sinh vận dụng kiến thức hóa học về cấu tạo protein và α-amino acid, liên kết peptide, xúc tác sinh học của enzyme protease, vai trò giảm hoạt độ nước của NaCl, vị umami (glutamic acid/glutamate) và khái niệm độ đạm (nitrogen tổng số theo g/L) để hiểu quy trình ủ chượp, kiểm soát chất lượng và vệ sinh an toàn thực phẩm.',
    discoveryQuestion:
      'Vì sao khi ủ cá với muối trong thời gian thích hợp, protein trong cá dần chuyển hóa tạo vị và hương đặc trưng của nước mắm? Vì sao không thể đánh giá an toàn thực phẩm chỉ bằng độ đạm hoặc màu sắc?',
    chemistryTable: {
      title: 'Vai trò & Chất lượng trong ủ chượp nước mắm',
      headers: ['Yếu tố / Khái niệm', 'Bản chất & Vai trò khoa học'],
      rows: [
        [
          'Enzyme protease',
          'Chất xúc tác sinh học phân giải liên kết peptide trong protein thành peptide ngắn và amino acid; hoạt tính phụ thuộc nhiệt độ, pH và độ mặn.',
        ],
        [
          'Muối ăn (NaCl)',
          'Giảm hoạt độ nước, hạn chế nhiều vi sinh vật gây hư hỏng; nồng độ muối cao có thể ức chế một số enzyme nên cần kiểm soát điều kiện ủ và vệ sinh.',
        ],
        [
          'Amino acid & Hương vị',
          'Glutamic acid và glutamate góp phần tạo vị umami; nhiều hợp chất bay hơi hình thành khi ủ tạo nên hương nước mắm đặc trưng.',
        ],
        [
          'Độ đạm (g/L)',
          'Biểu thị lượng nitrogen tổng số theo g/L, không đồng nhất với protein hay amino acid tự do; không thể đánh giá an toàn thực phẩm chỉ bằng độ đạm hoặc màu sắc.',
        ],
      ],
    },
    equations: [
      {
        id: '09-eq-1',
        title: 'Sơ đồ thủy phân protein bằng xúc tác enzyme',
        equation: 'Protein + nước → peptide ngắn → amino acid',
        condition: 'xúc tác enzyme protease',
        explanation:
          'Thủy phân chuỗi polypeptide tạo các phân tử nhỏ hơn và amino acid.',
      },
      {
        id: '09-eq-2',
        title: 'Phản ứng cắt đứt liên kết peptide',
        equation: '–CO–NH– + H₂O → –COOH + H₂N–',
        explanation:
          'Dạng biểu diễn quy ước; trạng thái proton hóa thực tế phụ thuộc pH môi trường.',
      },
    ],
    knowledgeSections: [
      {
        code: '2.1',
        title: 'Protein và amino acid',
        paragraphs: [
          'Protein là hợp chất cao phân tử được cấu tạo từ các gốc α-amino acid liên kết với nhau bằng liên kết peptide (–CO–NH–). Amino acid là hợp chất hữu cơ chứa đồng thời nhóm amino và nhóm carboxyl. Công thức chung của nhiều α-amino acid: H₂N–CH(R)–COOH.',
        ],
      },
      {
        code: '2.2',
        title: 'Vai trò của enzyme trong quá trình ủ chượp',
        paragraphs: [
          'Enzyme là chất xúc tác sinh học. Các enzyme protease xúc tác thủy phân liên kết peptide trong protein, tạo peptide ngắn hơn và amino acid. Enzyme làm tăng tốc độ phản ứng, không bị tiêu hao theo phương trình phản ứng tổng quát; hoạt tính phụ thuộc nhiệt độ, pH và độ mặn.',
        ],
        reactionBox: {
          items: [
            {
              label: 'Sơ đồ chuyển hóa',
              formula:
                'Protein + nước → peptide ngắn → amino acid (xúc tác enzyme protease)',
            },
            {
              label: 'Minh họa thủy phân một liên kết peptide',
              formula: '–CO–NH– + H₂O → –COOH + H₂N–',
            },
          ],
          note: 'Các nhóm chức được biểu diễn ở dạng quy ước; trạng thái proton hóa thực tế phụ thuộc pH môi trường.',
        },
      },
      {
        code: '2.3',
        title: 'Vai trò của muối và chất lượng nước mắm',
        paragraphs: [
          'Sodium chloride (NaCl) làm giảm hoạt độ nước, hạn chế sự phát triển của nhiều vi sinh vật gây hư hỏng. Tuy nhiên, muối không tiêu diệt mọi vi sinh vật và nồng độ muối cao có thể ức chế một số enzyme. Vì vậy cần kiểm soát điều kiện ủ và vệ sinh thực phẩm.',
          'Amino acid, đặc biệt glutamic acid và glutamate, góp phần tạo vị umami. Hương nước mắm còn liên quan đến nhiều hợp chất bay hơi hình thành trong quá trình ủ.',
          'Độ đạm thường biểu thị lượng nitrogen tổng số theo g/L; không đồng nhất với hàm lượng protein hay amino acid tự do. Không thể đánh giá an toàn thực phẩm chỉ bằng độ đạm hoặc màu sắc.',
        ],
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: undefined,
    flashcards: [],
    quiz: [],
    matchingGame: {
      title: 'Trò chơi 2 – Giải mã quy trình ủ chượp',
      subtitle:
        'Ghép mỗi nội dung ở cột A với một nội dung phù hợp ở cột B. Mỗi lựa chọn chỉ dùng một lần trong từng trò chơi. Học sinh chọn một mục ở cột A rồi chọn mục tương ứng ở cột B (hoặc kéo thả).',
      pairs: [
        {
          id: '09-match-1',
          left: '1. Trộn cá với muối',
          rightId: 'B',
          explanation:
            'Muối làm giảm hoạt độ nước, hạn chế nhiều vi sinh vật.',
          hint: 'Hãy nghĩ đến vai trò bảo quản của muối ăn (NaCl) đối với hoạt độ nước và vi sinh vật gây hư hỏng.',
        },
        {
          id: '09-match-2',
          left: '2. Ủ chượp',
          rightId: 'C',
          explanation:
            'Trong thời gian ủ, enzyme protease phân giải protein.',
          hint: 'Đây là giai đoạn enzyme protease xúc tác thủy phân liên kết peptide trong protein.',
        },
        {
          id: '09-match-3',
          left: '3. Lọc dịch mắm',
          rightId: 'A',
          explanation:
            'Lọc là bước tách vật lí tách dịch mắm khỏi phần bã.',
          hint: 'Đây là bước tách vật lí giúp thu phần nước mắm lỏng trong và loại bỏ phần bã rắn.',
        },
      ],
      options: [
        { id: 'A', label: 'A. Tách dịch mắm khỏi phần bã' },
        { id: 'B', label: 'B. Giảm hoạt độ nước, hạn chế nhiều vi sinh vật' },
        { id: 'C', label: 'C. Tạo điều kiện cho quá trình phân giải protein' },
      ],
      summaryAnswer: '1–B; 2–C; 3–A',
      summaryExplanation:
        'Muối hỗ trợ bảo quản; trong thời gian ủ, enzyme phân giải protein; lọc là bước tách vật lí.',
    },
    funFacts: [
      'Vì sao nước mắm có vị umami đậm đà? — Các amino acid, đặc biệt là glutamic acid và glutamate hình thành trong quá trình thủy phân protein, góp phần tạo vị umami đặc trưng.',
      'Độ đạm phản ánh điều gì? — Độ đạm thường biểu thị lượng nitrogen tổng số theo g/L; không đồng nhất với hàm lượng protein hay amino acid tự do.',
      'Vì sao cần kiểm soát độ mặn và vệ sinh khi ủ? — NaCl giảm hoạt độ nước để hạn chế nhiều vi sinh vật gây hỏng, nhưng không diệt mọi vi sinh vật và độ mặn cao có thể ức chế enzyme; không đánh giá an toàn chỉ qua độ đạm hay màu sắc.',
    ],
  },
  {
    id: '10',
    code: '10',
    clusterId: 'cum-3',
    title: 'Rừng ngập mặn Xuân Thủy: Lá phổi xanh & Nhà máy lọc nước tự nhiên',
    subtitle: 'Hấp phụ, chuyển hóa chất',
    address:
      'Vườn quốc gia Xuân Thủy, vùng cửa sông Hồng (Khu Ramsar đầu tiên của Việt Nam và Đông Nam Á, công nhận năm 1989)',
    tagline: 'Hiểu hóa học – Bảo vệ rừng xanh – Gìn giữ sự sống!',
    coverImage: '/images/hero-bien-giao-thuy.png',
    intro:
      'Vườn quốc gia Xuân Thủy nằm ở vùng cửa sông Hồng đổ ra biển. Năm 1989, khu vực được công nhận là khu Ramsar đầu tiên của Việt Nam và Đông Nam Á.\n\nRễ cây và bùn trầm tích giúp giữ chất lơ lửng, hấp phụ một số chất ô nhiễm và tạo môi trường cho vi sinh vật chuyển hóa chất hữu cơ.',
    stemValue:
      'Từ hệ sinh thái rừng ngập mặn Xuân Thủy, học sinh vận dụng kiến thức hóa học và môi trường về hấp phụ bề mặt, chuyển hóa nitrogen (nitrate hóa và khử nitrate), cân bằng pH (hệ carbonate – hydrogencarbonate), thí nghiệm mô hình lọc nước sinh thái và vai trò carbon xanh để hình thành tư duy bảo vệ môi trường bền vững.',
    discoveryQuestion:
      'Vì sao rừng ngập mặn Xuân Thủy được ví như lá phổi xanh và nhà máy lọc nước tự nhiên của vùng cửa sông? Khi pH nguồn nước giảm bất thường hoặc dư thừa dinh dưỡng N, P, điều gì có thể xảy ra với hệ sinh thái?',
    chemistryTable: {
      title: 'Phân biệt 4 quá trình lọc và chuyển hóa trong vùng ngập mặn',
      headers: ['Quá trình', 'Bản chất và ví dụ'],
      rows: [
        ['Lọc cơ học', 'Giữ hạt rắn không tan; cát giữ cặn.'],
        ['Hấp phụ', 'Tập trung trên bề mặt; mùn giữ một số ion.'],
        ['Hấp thụ', 'Đi vào bên trong pha khác; CO₂ hòa tan trong nước.'],
        ['Chuyển hóa sinh học', 'Vi sinh vật biến đổi chất.'],
      ],
    },
    equations: [
      {
        id: '10-eq-1',
        title: 'Nitrate hóa (trong điều kiện có oxygen)',
        equation: 'NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O',
        explanation:
          'Vi sinh vật hiếu khí chuyển hóa ammonium thành nitrate, nằm trong chu trình điều hòa nitrogen.',
      },
      {
        id: '10-eq-2',
        title: 'Hệ cân bằng carbonate – hydrogencarbonate',
        equation:
          'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻',
        explanation:
          'Hệ đệm carbonate – hydrogencarbonate góp phần hạn chế biến động pH của nguồn nước.',
      },
    ],
    knowledgeSections: [
      {
        code: '2.1',
        title: 'Hấp phụ bề mặt',
        paragraphs: [
          'Các nguyên tử, phân tử hoặc ion tập trung trên bề mặt vật liệu. Khoáng sét, mùn hữu cơ và màng sinh học có thể giữ một số ion như Pb²⁺, Cu²⁺, Cd²⁺. Hiệu quả phụ thuộc vào pH, độ mặn, diện tích bề mặt và bản chất vật liệu.',
        ],
        table: {
          title: 'Phân biệt 4 quá trình',
          headers: ['Quá trình', 'Bản chất và ví dụ'],
          rows: [
            ['Lọc cơ học', 'Giữ hạt rắn không tan; cát giữ cặn.'],
            ['Hấp phụ', 'Tập trung trên bề mặt; mùn giữ một số ion.'],
            ['Hấp thụ', 'Đi vào bên trong pha khác; CO₂ hòa tan trong nước.'],
            ['Chuyển hóa sinh học', 'Vi sinh vật biến đổi chất.'],
          ],
        },
      },
      {
        code: '2.2',
        title: 'Chuyển hóa nitrogen',
        paragraphs: [
          'Các quá trình chuyển hóa sinh học góp phần điều hòa hàm lượng nitrogen trong vùng cửa sông và hạn chế nguy cơ phú dưỡng.',
        ],
        reactionBox: {
          items: [
            {
              label: 'Sơ đồ giản lược',
              formula: 'Nitrogen hữu cơ → NH₄⁺ → NO₂⁻ → NO₃⁻ → N₂',
            },
            {
              label: 'Nitrate hóa (trong điều kiện có oxygen)',
              formula: 'NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O',
            },
            {
              label: 'Khử nitrate qua các chất trung gian (khi thiếu oxygen thích hợp)',
              formula: 'NO₃⁻ → NO₂⁻ → NO → N₂O → N₂',
            },
          ],
          note: 'Trong điều kiện thiếu oxygen thích hợp, vi sinh vật có thể khử nitrate qua các chất trung gian: NO₃⁻ → NO₂⁻ → NO → N₂O → N₂. Các quá trình góp phần điều hòa nitrogen và hạn chế nguy cơ phú dưỡng.',
        },
      },
      {
        code: '2.3',
        title: 'Cân bằng pH',
        paragraphs: [
          'Hệ carbonate – hydrogencarbonate góp phần hạn chế biến động pH trong môi trường nước. Tuy nhiên, pH thực tế phụ thuộc thủy triều, độ mặn, vi sinh vật và sự phân hủy chất hữu cơ.',
        ],
        reactionBox: {
          items: [
            {
              label: 'Công thức biểu diễn pH',
              formula: 'pH = −log[H⁺] (gần đúng trong dung dịch loãng)',
            },
            {
              label: 'Hệ carbonate – hydrogencarbonate',
              formula:
                'CO₂ + H₂O ⇌ H₂CO₃\nH₂CO₃ ⇌ H⁺ + HCO₃⁻\nHCO₃⁻ ⇌ H⁺ + CO₃²⁻',
            },
          ],
        },
      },
      {
        code: '2.4',
        title: 'Thí nghiệm mô hình lọc nước sinh thái',
        paragraphs: [
          'Thí nghiệm sử dụng cột lọc nhiều tầng vật liệu để mô phỏng cơ chế giữ hạt rắn lơ lửng (lọc cơ học) và hấp phụ bề mặt trong vùng rễ – trầm tích rừng ngập mặn Xuân Thủy.',
        ],
      },
    ],
    processSteps: [],
    infographics: [],
    videoUrl: 'https://www.youtube.com/watch?v=4r_0lnvB3mI',
    videoScript: [
      {
        timestamp: '0–10s',
        title: 'Toàn cảnh rừng',
        description:
          'Rừng ngập mặn Xuân Thủy được ví như lá phổi xanh và nhà máy lọc nước tự nhiên của vùng cửa sông.',
      },
      {
        timestamp: '10–30s',
        title: 'Cột lọc, mô phỏng hấp phụ',
        description:
          'Hệ thống rễ cây và lớp trầm tích giúp giữ lại chất lơ lửng và hấp phụ một số ion kim loại nặng.',
      },
      {
        timestamp: '30–45s',
        title: 'Kiểm tra pH, vi sinh vật',
        description:
          'Các quá trình chuyển hóa sinh học và cân bằng hóa học góp phần điều hòa môi trường sống của các loài thủy sinh.',
      },
    ],
    flashcards: [
      {
        id: '10-fc-1',
        front: 'Hấp phụ là gì?',
        back: 'Sự tập trung của nguyên tử, phân tử hoặc ion trên bề mặt vật liệu.',
      },
      {
        id: '10-fc-2',
        front: 'Vai trò vi sinh vật trong chu trình nitrogen?',
        back: 'Chuyển hóa hợp chất nitrogen, góp phần điều hòa dinh dưỡng.',
      },
      {
        id: '10-fc-3',
        front: 'Vì sao theo dõi pH?',
        back: 'pH ảnh hưởng sinh vật và trạng thái hóa học của chất trong nước.',
      },
    ],
    quiz: [],
    greenSquadGame: {
      title: 'BIỆT ĐỘI XANH – GIẢI CỨU RỪNG NGẬP MẶN',
      description:
        'Người chơi nhập vai nhà khoa học môi trường, vượt qua ba nhiệm vụ bảo vệ Xuân Thủy.',
      stampTitle: 'QR 10 – Chiến binh xanh Xuân Thủy',
      stampMessage: 'Hiểu hóa học – Bảo vệ rừng xanh – Gìn giữ sự sống!',
      missions: [
        {
          id: '10-m-1',
          badge: 'Nhiệm vụ 1. Giải cứu nguồn nước',
          question:
            'Nguồn nước ven rừng có nhiều chất hữu cơ hòa tan gây màu và mùi. Chọn vật liệu hấp phụ phù hợp.',
          options: ['Sỏi lớn.', 'Than hoạt tính.', 'Hạt nhựa.', 'Muối ăn.'],
          correctIndex: 1,
          explanation:
            'Than hoạt tính có nhiều lỗ xốp và diện tích bề mặt lớn, giúp hấp phụ nhiều chất hữu cơ gây màu và mùi.',
          points: 10,
        },
        {
          id: '10-m-2',
          badge: 'Nhiệm vụ 2. Ngăn chặn phú dưỡng',
          question:
            'Nước thải giàu hợp chất nitrogen và phosphorus chảy vào cửa sông, khiến tảo phát triển mạnh. Chọn giải pháp.',
          options: [
            'Bổ sung phân bón.',
            'Chặt bỏ cây ngập mặn.',
            'Kiểm soát nguồn thải và bảo vệ rừng ngập mặn.',
            'Bổ sung muối ăn.',
          ],
          correctIndex: 2,
          explanation:
            'Kiểm soát nguồn dinh dưỡng dư thừa giúp hạn chế phú dưỡng; vi sinh vật trong trầm tích tham gia chuyển hóa nitrogen.',
          points: 10,
        },
        {
          id: '10-m-3',
          badge: 'Nhiệm vụ 3. Bảo vệ sự sống thủy sinh',
          question: 'pH nguồn nước giảm bất thường. Bạn cần làm gì?',
          options: [
            'Đổ trực tiếp sodium hydroxide xuống sông.',
            'Bỏ qua hiện tượng.',
            'Bổ sung hydrochloric acid.',
            'Theo dõi pH, xác định nguyên nhân và kiểm soát nguồn ô nhiễm.',
          ],
          correctIndex: 3,
          explanation:
            'Cần xác định nguyên nhân trước khi xử lý. Bổ sung acid hoặc base trực tiếp có thể gây nguy hiểm cho sinh vật.',
          points: 10,
        },
      ],
    },
    funFacts: [
      'Carbon xanh — Rừng ngập mặn hấp thụ CO₂ qua quang hợp, lưu giữ carbon trong sinh khối và trầm tích. Phương trình quang hợp: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (ánh sáng, diệp lục).',
      'Rễ thở — Một số cây có rễ nhô lên mặt bùn để trao đổi khí trong điều kiện đất thiếu oxygen.',
      'Thích nghi với muối — Tùy loài, cây hạn chế muối vào rễ, tích lũy muối trong mô hoặc bài tiết muối qua tuyến lá.',
      'Phú dưỡng — Dư thừa nitrogen và phosphorus có thể làm tảo phát triển mạnh; phân hủy sinh khối tiêu thụ oxygen hòa tan.',
      'Than hoạt tính — Cấu trúc xốp giúp hấp phụ nhiều chất hữu cơ nhưng không loại bỏ được mọi chất ô nhiễm.',
    ],
    closingMessage:
      'THÔNG ĐIỆP: Hiểu hóa học – Bảo vệ rừng xanh – Gìn giữ sự sống!',
  },
  {
    id: '11',
    code: '11',
    clusterId: 'cum-3',
    title: 'Rừng Cúc Phương: Bí mật hóa học của lá phổi xanh',
    subtitle: 'CO₂, quang hợp',
    address:
      'Vườn quốc gia Cúc Phương (giáp ranh Ninh Bình – Thanh Hóa – Hòa Bình)',
    tagline:
      'Mỗi chiếc lá là một nhà máy hóa học xanh. Bảo vệ rừng hôm nay là bảo vệ sự sống ngày mai.',
    coverImage: '/images/hero-cuc-phuong.png',
    intro:
      'Cúc Phương nổi tiếng với rừng nguyên sinh, cây cổ thụ, hang động và nhiều loài động, thực vật quý hiếm.\n\nRừng có vai trò quan trọng trong chu trình carbon. Thực vật sử dụng ánh sáng để chuyển hóa CO₂ và nước thành chất hữu cơ, giải phóng oxygen.',
    stemValue:
      'Từ hệ sinh thái rừng nguyên sinh Cúc Phương, học sinh kết nối kiến thức hóa học và sinh học về chu trình carbon, quá trình quang hợp (chuyển hóa CO₂ và nước nhờ ánh sáng tạo chất hữu cơ và giải phóng O₂) để nhận thức giá trị bảo tồn đa dạng sinh học và bảo vệ rừng.',
    discoveryQuestion:
      'Vì sao rừng nguyên sinh Cúc Phương được ví như lá phổi xanh và đóng vai trò quan trọng trong chu trình carbon? Quá trình quang hợp ở thực vật diễn ra như thế nào để chuyển hóa CO₂ và nước thành chất hữu cơ, giải phóng oxygen?',
    chemistryTable: {
      title: 'Đặc điểm của Carbon dioxide (CO₂)',
      headers: ['Đặc điểm', 'Nội dung'],
      rows: [
        ['Khối lượng mol', '44 g/mol'],
        ['Trạng thái', 'Khí không màu, không mùi ở điều kiện thường'],
        ['Phân loại', 'Acidic oxide'],
        [
          'Liên kết',
          'Cộng hóa trị có cực C=O; phân tử không phân cực do đối xứng',
        ],
        ['Nguồn phát sinh', 'Hô hấp, đốt nhiên liệu, phân hủy chất hữu cơ'],
        ['Vai trò', 'Nguyên liệu quang hợp, khí gây hiệu ứng nhà kính'],
      ],
    },
    equations: [
      {
        id: '11-eq-1',
        title: 'Hòa tan CO₂ trong nước',
        equation: 'CO₂ + H₂O ⇌ H₂CO₃',
        explanation:
          'CO₂ hòa tan một phần trong nước tạo dung dịch carbonic acid yếu.',
      },
      {
        id: '11-eq-2',
        title: 'Nhận biết khí CO₂ bằng nước vôi trong',
        equation: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O',
        explanation:
          'Phản ứng với calcium hydroxide tạo kết tủa trắng, thường dùng để nhận biết CO₂.',
      },
      {
        id: '11-eq-3',
        title: 'Phương trình quang hợp ở thực vật',
        equation: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
        condition: 'ánh sáng, chlorophyll',
        explanation:
          'Thực vật sử dụng năng lượng ánh sáng với sự tham gia của chlorophyll để tổng hợp chất hữu cơ từ CO₂ và nước, đồng thời giải phóng oxygen.',
      },
    ],
    knowledgeSections: [
      {
        code: '2.1',
        title: 'Carbon dioxide – CO₂',
        paragraphs: [
          'Phân tử CO₂ có cấu tạo thẳng O=C=O (góc liên kết 180°). Dù mỗi liên kết đôi C=O mang tính cộng hóa trị có cực, phân tử CO₂ vẫn không phân cực nhờ cấu trúc đối xứng thẳng.',
        ],
        table: {
          title: 'Bảng đặc điểm CO₂',
          headers: ['Đặc điểm', 'Nội dung'],
          rows: [
            ['Khối lượng mol', '44 g/mol'],
            ['Trạng thái', 'Khí không màu, không mùi ở điều kiện thường'],
            ['Phân loại', 'Acidic oxide'],
            [
              'Liên kết',
              'Cộng hóa trị có cực C=O; phân tử không phân cực do đối xứng',
            ],
            ['Nguồn phát sinh', 'Hô hấp, đốt nhiên liệu, phân hủy chất hữu cơ'],
            ['Vai trò', 'Nguyên liệu quang hợp, khí gây hiệu ứng nhà kính'],
          ],
        },
        reactionBox: {
          items: [
            {
              label: 'Hòa tan trong nước',
              formula: 'CO₂ + H₂O ⇌ H₂CO₃',
            },
            {
              label: 'Phản ứng nhận biết CO₂',
              formula: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O',
            },
          ],
          note: 'Phản ứng với calcium hydroxide tạo kết tủa trắng, thường dùng để nhận biết CO₂.',
        },
      },
      {
        code: '2.2',
        title: 'Quang hợp – Nhà máy hóa học trong chiếc lá',
        paragraphs: [
          'Thực vật sử dụng năng lượng ánh sáng với sự tham gia của chlorophyll để tổng hợp chất hữu cơ từ CO₂ và nước, đồng thời giải phóng oxygen.',
        ],
        reactionBox: {
          items: [
            {
              label: 'Phương trình hóa học trọng tâm',
              formula: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
            },
          ],
          note: 'Điều kiện: ánh sáng, chlorophyll.',
        },
        table: {
          title: 'Vai trò các thành phần trong quang hợp',
          headers: ['Thành phần', 'Vai trò'],
          rows: [
            ['CO₂', 'Cung cấp carbon'],
            ['H₂O', 'Cung cấp electron và hydrogen'],
            ['Ánh sáng', 'Cung cấp năng lượng'],
            ['Chlorophyll', 'Hấp thụ năng lượng ánh sáng'],
            ['C₆H₁₂O₆', 'Đại diện sản phẩm carbohydrate'],
            ['O₂', 'Sản phẩm giải phóng'],
          ],
        },
      },
    ],
    processSteps: [],
    gallery: [
      {
        id: '11-gal-1',
        title: '1. Cây chò chỉ cổ thụ ngàn năm tuổi',
        caption:
          'Những tán cây cổ thụ vươn cao đón ánh sáng mặt trời, thực hiện quang hợp hấp thụ CO₂ và tích lũy carbon trong sinh khối gỗ.',
        imageUrl: '/assets/aistudio/tram11-cay-cho-co-thu_60fefca2.jpg',
      },
      {
        id: '11-gal-2',
        title: '2. Rừng nguyên sinh và dòng suối tự nhiên Cúc Phương',
        caption:
          'Hệ sinh thái rừng rậm nhiệt đới xanh quanh năm giúp điều hòa khí hậu, giữ nguồn nước và duy trì chu trình O₂ – CO₂.',
        imageUrl: '/assets/aistudio/tram11-rung-cuc-phuong_1146d22d.jpg',
      },
      {
        id: '11-gal-3',
        title: '3. Voọc mông trắng – Loài linh trưởng quý hiếm đặc hữu',
        caption:
          'Rừng Cúc Phương là ngôi nhà bảo tồn nhiều loài động vật quý hiếm, minh chứng cho giá trị của đa dạng sinh học bền vững.',
        imageUrl: '/assets/aistudio/tram11-vooc-mong-trang_5519af42.jpg',
      },
      {
        id: '11-gal-4',
        title: '4. Mùa bướm rừng rực rỡ tại Vườn quốc gia Cúc Phương',
        caption:
          'Hàng triệu cánh bướm xuất hiện theo mùa phản ánh môi trường rừng nguyên sinh trong lành và hệ sinh thái cân bằng.',
        imageUrl: '/assets/aistudio/tram11-mua-buom-cuc-phuong_94b39571.jpg',
      },
    ],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '11-fc-1',
        front: 'CO₂ có vai trò gì trong quang hợp?',
        back: 'Cung cấp carbon để tổng hợp carbohydrate và chất hữu cơ.',
      },
      {
        id: '11-fc-2',
        front: 'Oxygen giải phóng có nguồn gốc từ đâu?',
        back: 'Từ quá trình oxi hóa nước trong pha sáng.',
      },
      {
        id: '11-fc-3',
        front: 'Quang hợp chuyển hóa năng lượng như thế nào?',
        back: 'Chuyển năng lượng ánh sáng thành năng lượng hóa học tích lũy trong chất hữu cơ.',
      },
    ],
    quiz: [
      {
        id: '11-q-1',
        question:
          'Hai chất nguyên liệu chính trong phương trình tổng quát của quang hợp là gì?',
        options: ['O₂ và H₂O', 'CO₂ và H₂O', 'CO₂ và O₂', 'C₆H₁₂O₆ và O₂'],
        correctIndex: 1,
        explanation:
          'Thực vật sử dụng CO₂ và nước nhờ năng lượng ánh sáng để tổng hợp chất hữu cơ.',
        points: 10,
      },
      {
        id: '11-q-2',
        question:
          'Oxygen giải phóng trong quang hợp có nguồn gốc trực tiếp từ chất nào?',
        options: ['CO₂', 'Glucose', 'H₂O', 'Chlorophyll'],
        correctIndex: 2,
        explanation:
          'Nước bị oxi hóa trong pha sáng, cung cấp electron và giải phóng oxygen.',
        points: 10,
      },
      {
        id: '11-q-3',
        question:
          'Vì sao bảo vệ rừng Cúc Phương góp phần giảm nhẹ biến đổi khí hậu?',
        options: [
          'Cây hấp thụ CO₂ và lưu giữ carbon trong sinh khối, đất rừng',
          'Cây ngừng hô hấp',
          'Rừng làm biến mất toàn bộ CO₂',
          'Cây chuyển toàn bộ CO₂ thành O₂',
        ],
        correctIndex: 0,
        explanation:
          'Quang hợp chuyển carbon từ CO₂ thành chất hữu cơ; bảo vệ rừng duy trì kho carbon và hạn chế phát thải do mất rừng.',
        points: 10,
      },
    ],
    funFacts: [
      'Vì sao lá cây có màu xanh? — Chlorophyll hấp thụ mạnh ánh sáng đỏ và xanh tím, phản xạ hoặc truyền qua ánh sáng xanh lục. Phân tử có magnesium (Mg) ở trung tâm.',
      'Ban đêm cây có giải phóng CO₂ không? — Có. Cây hô hấp cả ngày và đêm; khi không có ánh sáng, quang hợp thông thường không diễn ra.',
      'Carbon trong thân cây đến từ đâu? — Phần lớn từ CO₂ khí quyển, được chuyển hóa thành cellulose, tinh bột, lignin và các chất hữu cơ khác.',
    ],
    closingMessage:
      'Mỗi chiếc lá là một nhà máy hóa học xanh. Bảo vệ rừng hôm nay là bảo vệ sự sống ngày mai.',
  },
  {
    id: '12',
    code: '12',
    clusterId: 'cum-3',
    title: 'Gốm Bồ Bát: Mật mã hóa học từ đất và lửa',
    subtitle: 'Silicate, chuyển hóa nhiệt',
    address: 'Làng nghề gốm Bồ Bát, tỉnh Ninh Bình',
    tagline:
      'Đất mang trong mình bí mật của khoáng vật. Lửa đánh thức sức mạnh của hóa học. Bàn tay nghệ nhân biến những điều bình dị thành di sản.',
    coverImage: '/images/tram12-san-pham-gom-bo-bat.jpg',
    intro:
      'Gốm Bồ Bát là làng nghề lâu đời của Ninh Bình, có mối liên hệ lịch sử với nghề gốm Bát Tràng theo các tư liệu về làng nghề. Nghề từng mai một và được khôi phục, kết hợp kỹ thuật truyền thống với công nghệ hiện đại.\n\nMỗi sản phẩm chứa đựng các quá trình bay hơi nước, biến đổi khoáng vật và hình thành cấu trúc vật liệu mới.',
    stemValue:
      'Từ làng nghề gốm Bồ Bát, học sinh khám phá mối liên hệ giữa tính dẻo của đất sét, quá trình bay hơi nước, biến đổi khoáng vật dưới tác dụng của nhiệt độ và cấu trúc vật liệu gốm để trân trọng giá trị khoa học – di sản của nghề thủ công truyền thống.',
    discoveryQuestion:
      'Từ đất sét, nước và lửa nung, những biến đổi vật lí và biến đổi hóa học nào diễn ra để tạo nên sản phẩm gốm bền chắc?',
    chemistryTable: {
      title: 'Thành phần nguyên liệu gốm thông dụng',
      headers: ['Nguyên liệu', 'Thành phần', 'Vai trò'],
      rows: [
        ['Cao lanh', 'Al₂Si₂O₅(OH)₄', 'Tạo hình, cung cấp aluminosilicate'],
        ['Thạch anh', 'SiO₂', 'Tạo cấu trúc, kiểm soát độ co'],
        ['Trường thạch', 'KAlSi₃O₈, NaAlSi₃O₈', 'Trợ chảy'],
        ['Nước', 'H₂O', 'Tạo độ dẻo'],
        ['Oxide kim loại', 'Fe₂O₃, CoO, CuO…', 'Tạo màu'],
      ],
    },
    equations: [
      {
        id: '12-eq-1',
        title: 'Phản ứng của SiO₂ với basic oxide',
        equation: 'SiO₂ + CaO → CaSiO₃',
        condition: 'nhiệt độ cao',
        explanation:
          'Các phương trình minh họa tính chất SiO₂, không đại diện toàn bộ cơ chế trong lò nung.',
      },
      {
        id: '12-eq-2',
        title: 'Phản ứng của SiO₂ với kiềm mạnh',
        equation: 'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O',
        condition: 'nhiệt độ cao',
        explanation:
          'SiO₂ là acidic oxide, phản ứng với kiềm mạnh ở điều kiện thích hợp tạo muối silicate.',
      },
    ],
    knowledgeSections: [
      {
        code: '2.1',
        title: 'Thành phần nguyên liệu',
        paragraphs: [],
        table: {
          title: 'Bảng nguyên liệu gốm thông dụng',
          headers: ['Nguyên liệu', 'Thành phần', 'Vai trò'],
          rows: [
            ['Cao lanh', 'Al₂Si₂O₅(OH)₄', 'Tạo hình, cung cấp aluminosilicate'],
            ['Thạch anh', 'SiO₂', 'Tạo cấu trúc, kiểm soát độ co'],
            ['Trường thạch', 'KAlSi₃O₈, NaAlSi₃O₈', 'Trợ chảy'],
            ['Nước', 'H₂O', 'Tạo độ dẻo'],
            ['Oxide kim loại', 'Fe₂O₃, CoO, CuO…', 'Tạo màu'],
          ],
        },
        note: 'Đây là nguyên liệu gốm thông dụng, không phải công thức phối liệu riêng đã kiểm chứng tại Bồ Bát.',
      },
      {
        code: '2.2',
        title: 'Silicon dioxide – SiO₂',
        paragraphs: [
          'SiO₂ có khối lượng mol 60 g/mol, là acidic oxide, có cấu trúc mạng cộng hóa trị trong thạch anh. Không tan và không phản ứng với nước ở điều kiện thường; phản ứng với một số basic oxide hoặc kiềm mạnh ở điều kiện thích hợp.',
        ],
        reactionBox: {
          items: [
            {
              label: 'Phản ứng với basic oxide',
              formula: 'SiO₂ + CaO → CaSiO₃ (nhiệt độ cao)',
            },
            {
              label: 'Phản ứng với kiềm mạnh',
              formula: 'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O (nhiệt độ cao)',
            },
          ],
          note: 'Các phương trình minh họa tính chất SiO₂, không đại diện toàn bộ cơ chế trong lò nung.',
        },
      },
      {
        code: '2.3',
        title: 'Cấu trúc silicate',
        paragraphs: [
          'Đơn vị cấu trúc cơ bản của nhiều khoáng silicate là tứ diện SiO₄, với silicon ở tâm và oxygen ở bốn đỉnh. Các tứ diện liên kết qua oxygen chung tạo mạch, lớp hoặc mạng không gian. Aluminium có thể tham gia mạng aluminosilicate. Cấu trúc góp phần tạo độ cứng, khả năng chịu nhiệt và độ bền hóa học.',
        ],
      },
      {
        code: '2.4',
        title: 'Quy trình sản xuất gốm',
        paragraphs: [],
        table: {
          title: 'Các công đoạn sản xuất gốm',
          headers: ['Công đoạn', 'Nội dung'],
          rows: [
            ['1. Chuẩn bị', 'Nghiền, phối trộn nguyên liệu và nước.'],
            ['2. Tạo hình', 'Bàn xoay hoặc khuôn; chủ yếu biến đổi vật lý.'],
            ['3. Sấy', 'Nước bay hơi, sản phẩm co lại.'],
            ['4. Tráng men', 'Phủ men và chất tạo màu.'],
            ['5. Nung', 'Biến đổi khoáng vật, kết khối, hình thành pha mới.'],
            ['6. Hoàn thiện', 'Làm nguội có kiểm soát, kiểm tra chất lượng.'],
          ],
        },
      },
    ],
    processSteps: [],
    gallery: [
      {
        id: '12-gal-1',
        title: '1. Gốm men trắng hoa văn xanh',
        caption:
          'Sản phẩm gốm nổi bật với lớp men sáng bóng và họa tiết trang trí tinh xảo.',
        imageUrl: '/images/tram12-gom-men-trang-hoa-xanh.jpg',
      },
      {
        id: '12-gal-2',
        title: '2. Sản phẩm gốm Bồ Bát',
        caption:
          'Đa dạng dáng bình, choé và đồ mỹ nghệ thể hiện sự kết hợp giữa nghề truyền thống và kỹ thuật hiện đại.',
        imageUrl: '/images/tram12-san-pham-gom-bo-bat.jpg',
      },
      {
        id: '12-gal-3',
        title: '3. Nghệ nhân tạo hình trên bàn xoay',
        caption:
          'Công đoạn định hình khối đất dẻo trước khi sấy khô và nung ở nhiệt độ cao.',
        imageUrl: '/images/tram12-tao-hinh-ban-xoay.jpg',
      },
    ],
    infographics: [],
    videoUrl: undefined,
    flashcards: [
      {
        id: '12-fc-1',
        label: '01 – Mật mã silicate',
        front: 'Thành phần chính của thạch anh?',
        back: 'SiO₂ – silicon dioxide.',
      },
      {
        id: '12-fc-2',
        label: '02 – Sức mạnh của lửa',
        front: 'Vì sao đất sét nung trở thành gốm cứng?',
        back: 'Biến đổi khoáng vật, kết khối và hình thành pha mới.',
      },
      {
        id: '12-fc-3',
        label: '03 – Bí mật sắc màu',
        front: 'Điều gì tạo màu men gốm?',
        back: 'Chất tạo màu, thành phần men, nhiệt độ và môi trường nung.',
      },
    ],
    quiz: [
      {
        id: '12-q-1',
        badge: 'Thử thách 1 (Chọn đất) · Câu 1/3',
        question: 'Thành phần hóa học chính của thạch anh là chất nào?',
        options: ['CaCO₃', 'NaCl', 'SiO₂', 'Fe₂O₃'],
        correctIndex: 2,
        explanation: 'Thạch anh là dạng tinh thể của silicon dioxide.',
        points: 10,
      },
      {
        id: '12-q-2',
        badge: 'Thử thách 2 (Nung gốm) · Câu 2/3',
        question: 'Quá trình nào là biến đổi hóa học?',
        options: [
          'Nhào đất sét với nước.',
          'Tạo hình bằng bàn xoay.',
          'Nước tự do bay hơi khi phơi.',
          'Kaolinite chuyển thành metakaolin khi nung.',
        ],
        correctIndex: 3,
        explanation: 'Kaolinite mất nhóm hydroxyl, tạo metakaolin và nước.',
        points: 10,
      },
      {
        id: '12-q-3',
        badge: 'Thử thách 3 (Tạo men) · Câu 3/3',
        question: 'Hợp chất nào thường tạo màu xanh lam cho men gốm?',
        options: ['CoO', 'NaCl', 'CaCO₃', 'SiO₂'],
        correctIndex: 0,
        explanation:
          'Hợp chất cobalt thường tạo màu xanh lam; màu còn phụ thuộc điều kiện nung.',
        points: 10,
      },
    ],
    funFacts: [
      'Vì sao gốm nung bền và chịu nhiệt tốt hơn đất sét khô? — Khi nung ở nhiệt độ cao, các khoáng vật sét biến đổi, kết khối và liên kết trong mạng silicate / aluminosilicate trở nên bền vững hơn so với liên kết vật lý tạm thời khi tạo hình hay phơi sấy.',
      'Vì sao cùng một chất tạo màu nhưng sắc độ men có thể khác nhau? — Màu sắc men phụ thuộc vào bản chất oxide kim loại, thành phần lớp men nền, nhiệt độ nung cũng như môi trường oxi hóa hay khử trong lò.',
      'Đất sét dẻo nhờ đâu? — Nhờ các hạt khoáng sét kích thước rất nhỏ có cấu trúc lớp và tương tác với phân tử nước (H₂O), tạo độ dẻo để nghệ nhân dễ tạo hình trước khi sấy và nung.',
    ],
    closingMessage:
      'Đất mang trong mình bí mật của khoáng vật. Lửa đánh thức sức mạnh của hóa học. Bàn tay nghệ nhân biến những điều bình dị thành di sản.',
  },
];

export function getStationByCode(code: string): Station | undefined {
  return STATIONS.find((station) => station.code === code || station.id === code);
}

export function getClusterById(clusterId: Cluster['id']): Cluster | undefined {
  return CLUSTERS.find((cluster) => cluster.id === clusterId);
}
