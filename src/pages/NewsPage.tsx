import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Newspaper,
  Sparkles,
} from 'lucide-react';

type NewsCategory = 'all' | 'stem' | 'field' | 'update';

interface NewsArticle {
  id: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  date: string;
  location: string;
  title: string;
  summary: string;
  detail: string;
  stationCode: string;
  stationLabel: string;
}

const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    category: 'update',
    categoryLabel: 'Cập nhật hệ thống',
    date: 'Hành trình 12/12 trạm',
    location: 'Toàn tỉnh Ninh Bình',
    title: 'Hoàn thiện trọn bộ 12 Trạm QR Di sản – Hóa học Ninh Bình',
    summary:
      'Cả 3 cụm chuyên đề với 12 trạm trải nghiệm từ Tràng An đến Làng gốm Bồ Bát đã được tích hợp đầy đủ kiến thức, thẻ CHEM-FLIP 3D và trò chơi đóng dấu.',
    detail:
      'Học sinh và du khách có thể quét mã QR tại từng điểm đến hoặc truy cập bản đồ hành trình để khám phá các chủ đề hóa học gắn liền với thiên nhiên, văn hóa và môi trường Ninh Bình, tích lũy tối đa 360 điểm trên Hộ chiếu số.',
    stationCode: '12',
    stationLabel: 'Khám phá Trạm cuối QR 12 · Gốm Bồ Bát',
  },
  {
    id: 'news-2',
    category: 'field',
    categoryLabel: 'Trải nghiệm thực địa',
    date: 'Cụm I · Vật chất & Biến đổi',
    location: 'Tràng An – Tam Cốc – Vân Long – Kênh Gà',
    title: 'Giải mã hệ thống hang động karst và suối khoáng nóng qua lăng kính hóa học',
    summary:
      'Hoạt động học tập ngoài trời giúp học sinh quan sát trực tiếp phản ứng hòa tan và kết tủa CaCO₃ tạo nên nhũ đá triệu năm tại vùng lõi di sản Tràng An.',
    detail:
      'Tại Cụm I, người học kết hợp quan sát thực địa với mô hình cân bằng phản ứng CaCO₃ – CO₂ – H₂O, chỉ số khoáng chất trong nước nóng Kênh Gà và cấu trúc tinh thể tạo hình đá vôi.',
    stationCode: '01',
    stationLabel: 'Mở Trạm QR 01 · Quần thể Tràng An',
  },
  {
    id: 'news-3',
    category: 'stem',
    categoryLabel: 'Hành trình STEM',
    date: 'Cụm III · Chuyển hóa & Môi trường',
    location: 'Vườn quốc gia Cúc Phương',
    title: 'Mô hình quang hợp định tính và thử thách "Giải mã lá phổi xanh" tại Trạm 11',
    summary:
      'Phòng thí nghiệm mô phỏng tại Trạm 11 cho phép điều chỉnh cường độ ánh sáng, nồng độ CO₂ và độ ẩm để quan sát yếu tố giới hạn tốc độ quang hợp.',
    detail:
      'Thông qua thí nghiệm ảo trực quan kết hợp câu hỏi tình huống, học sinh nắm vững vai trò của CO₂, nguồn gốc O₂ từ quá trình oxi hóa nước và ý nghĩa của việc bảo vệ rừng nguyên sinh trong chu trình carbon.',
    stationCode: '11',
    stationLabel: 'Mở Trạm QR 11 · Rừng Cúc Phương',
  },
  {
    id: 'news-4',
    category: 'stem',
    categoryLabel: 'Hành trình STEM',
    date: 'Cụm III · Vật liệu Silicate',
    location: 'Làng nghề gốm Bồ Bát, Yên Mô',
    title: 'Từ đất sét cao lanh đến men gốm oxit: Chạm vào mật mã lửa và silicate',
    summary:
      'Khám phá 6 công đoạn làm gốm Bồ Bát cùng bảng phối màu men oxit kim loại (CoO, Fe₂O₃, CuO) và cấu trúc tứ diện SiO₄.',
    detail:
      'Người tham gia được tìm hiểu sự khác biệt giữa biến đổi vật lí khi nhào đất – tạo hình – phơi sấy và biến đổi hóa học khi kaolinite mất nhóm hydroxyl, kết khối trong lò nung nhiệt độ cao để mở khóa dấu QR 12.',
    stationCode: '12',
    stationLabel: 'Chinh phục Trạm QR 12 · Gốm Bồ Bát',
  },
];

const CATEGORY_TABS: { id: NewsCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'stem', label: 'Hành trình STEM' },
  { id: 'field', label: 'Trải nghiệm thực địa' },
  { id: 'update', label: 'Cập nhật trạm' },
];

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');
  const [expandedId, setExpandedId] = useState<string>('news-1');

  const visibleArticles =
    selectedCategory === 'all'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 pb-24 sm:px-6 lg:px-8 md:pb-16">
      <div className="mb-6">
        <a
          href="#/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-2 text-sm font-semibold text-[var(--primary-900)] transition-all duration-300 ease-out hover:bg-[var(--surface-100)] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang chủ</span>
        </a>
      </div>

      <section className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-6 shadow-heritage sm:p-8">
        <div className="border-b border-[var(--line)] pb-5">
          <p className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            <span>Tin tức & Hoạt động trải nghiệm</span>
          </p>
          <h1 className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
            Nhật ký hành trình STEM Hóa học Ninh Bình
          </h1>
          <p className="mt-2 text-left text-[15px] md:text-base leading-relaxed text-[var(--ink-600)] md:text-justify">
            Cập nhật các điểm nhấn chuyên đề, hoạt động trải nghiệm thực địa và tính năng tương tác
            mới trên 12 trạm di sản.
          </p>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Lọc tin tức theo chuyên mục"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-xs md:text-[13px] font-semibold transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? 'border-[#0B3D3A] bg-[#0B3D3A] text-[#FBF8F1]'
                      : 'border-[var(--line)] bg-[var(--surface-100)] text-[var(--ink-600)] hover:border-[#C9962E] hover:text-[var(--ink-900)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {visibleArticles.map((article) => {
            const isExpanded = expandedId === article.id;

            return (
              <article
                key={article.id}
                className="rounded-[16px] border border-[var(--line)] bg-white p-5 shadow-[0_4px_14px_rgba(11,61,58,0.05)] transition-all duration-300 hover:border-[#C9962E]/70 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F4EA] px-3 py-1 text-xs font-semibold text-[#0B3D3A]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C9962E]" aria-hidden="true" />
                    <span>{article.categoryLabel}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--ink-600)]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-700)]" aria-hidden="true" />
                      <span>{article.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[var(--primary-600)]" aria-hidden="true" />
                      <span>{article.location}</span>
                    </span>
                  </div>
                </div>

                <h2 className="mt-3 font-display text-lg md:text-xl font-bold leading-snug text-[var(--ink-900)]">
                  {article.title}
                </h2>

                <p className="mt-2 text-left text-[15px] leading-relaxed text-[var(--ink-600)] md:text-justify md:text-base">
                  {article.summary}
                </p>

                {isExpanded && (
                  <div className="mt-3 rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-4 text-left text-[15px] leading-relaxed text-[var(--ink-900)] md:text-justify">
                    {article.detail}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : article.id)}
                    className="cursor-pointer text-xs md:text-[13px] font-semibold text-[var(--accent-700)] transition-colors hover:text-[#0B3D3A]"
                  >
                    {isExpanded ? 'Thu gọn nội dung' : 'Đọc chi tiết hoạt động'}
                  </button>

                  <a
                    href={`#/tram/${article.stationCode}`}
                    className="inline-flex items-center gap-1.5 text-xs md:text-[13px] font-semibold text-[#0B3D3A] transition-colors hover:text-[#137A6F]"
                  >
                    <span>{article.stationLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C9962E]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
