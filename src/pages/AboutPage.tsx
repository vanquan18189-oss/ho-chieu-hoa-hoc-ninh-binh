import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Compass,
  FlaskConical,
  QrCode,
  Sparkles,
  Stamp,
} from 'lucide-react';
import { CLUSTERS, STATIONS } from '../data/stations';

const STEPS = [
  {
    step: '01',
    icon: QrCode,
    title: 'Quét mã QR tại trạm di sản',
    description:
      'Dùng điện thoại quét mã QR tại danh thắng, di tích hoặc chọn trực tiếp trên Bản đồ hành trình để mở hồ sơ trạm tương ứng.',
  },
  {
    step: '02',
    icon: FlaskConical,
    title: 'Giải mã kiến thức & mô hình 4.0',
    description:
      'Khám phá bản chất hóa học gắn với địa chất, sinh thái và làng nghề truyền thống qua sơ đồ, bảng dữ liệu và mô phỏng tương tác.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Ghi nhớ nhanh với thẻ CHEM-FLIP 3D',
    description:
      'Tự kiểm tra trọng tâm phản ứng, công thức cấu tạo và cơ chế biến đổi chất thông qua bộ thẻ lật 3D trực quan.',
  },
  {
    step: '04',
    icon: Stamp,
    title: 'Chinh phục thử thách & đóng dấu Hộ chiếu',
    description:
      'Hoàn thành bộ câu hỏi thử thách tại mỗi trạm để nhận con dấu xác thực, tích lũy tối đa 360 điểm và mở khóa trọn bộ 12 dấu di sản.',
  },
];

export function AboutPage() {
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

      {/* Hero Summary Card */}
      <section className="rounded-[16px] border border-[var(--line)] bg-[#0B3D3A] p-6 text-[#FBF8F1] shadow-heritage sm:p-8">
        <p className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[#C9962E] uppercase">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Giới thiệu dự án STEM · Khoa học 4.0</span>
        </p>

        <h1 className="mt-2 font-display text-[24px] md:text-[34px] font-bold leading-tight text-[#FBF8F1]">
          Hộ Chiếu Du Lịch Hóa Học tỉnh Ninh Bình
        </h1>

        <p className="mt-3 text-left text-[15px] leading-relaxed text-[#DCEFEA]/95 md:text-justify md:text-base">
          Dự án STEM <strong>Hộ Chiếu Du Lịch Hóa Học tỉnh Ninh Bình</strong> kết hợp giữa giáo dục
          khoa học hiện đại và khám phá di sản địa phương. Mỗi danh thắng karst, hệ sinh thái tự nhiên,
          di tích lịch sử và làng nghề thủ công trên địa bàn tỉnh Ninh Bình được số hóa thành một trạm
          trải nghiệm QR sống động, giúp học sinh và du khách hiểu sâu hơn về bản chất hóa học ẩn sau
          vẻ đẹp quê hương.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[12px] border border-[#FBF8F1]/20 bg-[#137A6F]/35 p-4">
            <p className="font-display text-2xl font-bold text-[#C9962E] tabular-nums">3 Cụm</p>
            <p className="mt-1 text-xs md:text-[13px] font-semibold text-[#FBF8F1]">
              Vật chất · Vật liệu · Chuyển hóa
            </p>
          </div>
          <div className="rounded-[12px] border border-[#FBF8F1]/20 bg-[#137A6F]/35 p-4">
            <p className="font-display text-2xl font-bold text-[#C9962E] tabular-nums">
              {STATIONS.length} Trạm QR
            </p>
            <p className="mt-1 text-xs md:text-[13px] font-semibold text-[#FBF8F1]">
              Liên kết 12 địa danh đặc sắc Ninh Bình
            </p>
          </div>
          <div className="rounded-[12px] border border-[#FBF8F1]/20 bg-[#137A6F]/35 p-4">
            <p className="font-display text-2xl font-bold text-[#C9962E] tabular-nums">360 Điểm</p>
            <p className="mt-1 text-xs md:text-[13px] font-semibold text-[#FBF8F1]">
              Hộ chiếu số lưu trữ thành tích & con dấu
            </p>
          </div>
        </div>
      </section>

      {/* 3 Thematic Clusters */}
      <section className="mt-8 rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-6 shadow-heritage sm:p-8">
        <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
          <Atom className="h-4 w-4" aria-hidden="true" />
          <span>Cấu trúc nội dung khoa học</span>
        </div>
        <h2 className="mt-1 font-display text-[22px] md:text-[26px] font-bold text-[var(--ink-900)]">
          Ba cụm chủ đề xuyên suốt hành trình
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CLUSTERS.map((cluster) => {
            const count = STATIONS.filter((s) => s.clusterId === cluster.id).length;
            return (
              <article
                key={cluster.id}
                className="flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface-100)]/70 p-5"
              >
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase"
                    style={{
                      backgroundColor: cluster.tintColor,
                      color: cluster.accentColor,
                    }}
                  >
                    {cluster.roman} · {count} trạm
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink-900)]">
                    {cluster.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--accent-700)]">
                    {cluster.subtitle}
                  </p>
                  <p className="mt-2 text-left text-sm leading-relaxed text-[var(--ink-600)] md:text-justify">
                    {cluster.chemistryFocus}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4-Step Experience Flow */}
      <section className="mt-8 rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-6 shadow-heritage sm:p-8">
        <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Hướng dẫn trải nghiệm</span>
        </div>
        <h2 className="mt-1 font-display text-[22px] md:text-[26px] font-bold text-[var(--ink-900)]">
          4 bước chinh phục Hộ chiếu Hóa học
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-[14px] border border-[var(--line)] bg-white p-5 transition-all duration-300 hover:border-[#C9962E]/70"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0B3D3A] text-[#C9962E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xl font-bold text-[#C9962E] tabular-nums">
                    Bước {item.step}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink-900)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-left text-sm leading-relaxed text-[var(--ink-600)] md:text-justify">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5">
          <a
            href="#/ban-do"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#0B3D3A] px-5 py-2.5 text-sm font-semibold text-[#FBF8F1] transition-all duration-300 hover:bg-[#137A6F] active:scale-[0.98]"
          >
            <Compass className="h-4 w-4 text-[#C9962E]" aria-hidden="true" />
            <span>Mở Bản đồ 12 Trạm</span>
          </a>
          <a
            href="#/ho-chieu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[#C9962E]/70 bg-[#FBF8F1] px-5 py-2.5 text-sm font-semibold text-[#0B3D3A] transition-all duration-300 hover:bg-[#F3EDDD] active:scale-[0.98]"
          >
            <Stamp className="h-4 w-4 text-[#C9962E]" aria-hidden="true" />
            <span>Xem Hộ chiếu của bạn</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
