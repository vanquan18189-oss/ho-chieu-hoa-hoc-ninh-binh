import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  Award,
  CheckCircle2,
  FlaskConical,
  Loader2,
  MapPin,
  QrCode,
  Stamp,
  Users,
} from 'lucide-react';
import { JourneyRouteMap } from '../components/JourneyRouteMap';
import { QrModal } from '../components/QrModal';
import { RevealSection } from '../components/RevealSection';
import { StationArtwork } from '../components/StationArtwork';
import { CLUSTERS, HERO_TRANG_AN_IMAGE, STATIONS } from '../data/stations';
import { exportAllStationsQrDocx } from '../utils/exportQrDocx';
import type {
  ClusterId,
  PassportProgress,
  Station,
  StationPassportRecord,
} from '../types/station';

interface HomePageProps {
  progress: PassportProgress;
  totalMaxScore: number;
  totalStations: number;
  getStationRecord: (stationId: string) => StationPassportRecord;
}

export function HomePage({
  progress,
  totalMaxScore,
  totalStations,
  getStationRecord,
}: HomePageProps) {
  const [selectedCluster, setSelectedCluster] = useState<'all' | ClusterId>('all');
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [isExportingHeroQr, setIsExportingHeroQr] = useState(false);
  const [qrModalStation, setQrModalStation] = useState<Station | null>(null);

  const handleExportHeroQrDocx = async () => {
    if (isExportingHeroQr) return;
    setIsExportingHeroQr(true);
    try {
      await exportAllStationsQrDocx();
    } finally {
      setIsExportingHeroQr(false);
    }
  };

  const progressPercent = Math.min(
    100,
    Math.round((progress.stampedCount / Math.max(1, totalStations)) * 100)
  );

  const visibleClusters =
    selectedCluster === 'all'
      ? CLUSTERS
      : CLUSTERS.filter((cluster) => cluster.id === selectedCluster);

  const handleStartJourney = () => {
    const target = document.getElementById('hanh-trinh-12-tram');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-4 md:pb-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--primary-900)] text-[var(--surface-50)]">
        {!heroImageFailed && (
          <img
            src={HERO_TRANG_AN_IMAGE}
            alt="Phong cảnh danh thắng Tràng An tỉnh Ninh Bình"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageFailed(true)}
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
          />
        )}

        {/* Deep emerald-teal heritage gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(11, 61, 58, 0.90) 0%, rgba(17, 94, 86, 0.80) 55%, rgba(11, 61, 58, 0.92) 100%)',
          }}
        />

        {/* Subtle geometric-molecular pattern at 6% opacity */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="hero-hex-heritage"
              width="64"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <polygon
                points="32,2 60,16 60,40 32,54 4,40 4,16"
                fill="none"
                stroke="#FBF8F1"
                strokeWidth="1.2"
              />
              <circle cx="32" cy="28" r="3" fill="#C9962E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-hex-heritage)" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 pt-4 pb-10 sm:px-6 sm:pt-20 sm:pb-14 lg:px-8 lg:pt-[88px] lg:pb-16">
          {/* Nút biểu tượng nổi tải phiếu mã QR ở góc trên bên phải hero */}
          <div
            aria-label="Tải phiếu mã QR"
            className="relative z-20 mb-2 flex justify-end sm:absolute sm:top-5 sm:right-6 sm:mb-0 lg:top-6 lg:right-8"
          >
            <div className="hero-float-btn hero-float-delay-0 group/heroqr relative">
              <button
                type="button"
                onClick={handleExportHeroQrDocx}
                disabled={isExportingHeroQr}
                aria-label="Tải phiếu mã QR 12 trạm (.docx)"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C9962E]/60 bg-[#0B3D3A]/85 text-[#E6C166] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-[1.08] hover:border-[#C9962E] hover:bg-[#0B3D3A] hover:text-[#F6EBCB] hover:shadow-[0_6px_18px_rgba(11,61,58,0.45)] active:scale-[0.96] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] sm:h-11 sm:w-11"
              >
                {isExportingHeroQr ? (
                  <Loader2 className="h-[18px] w-[18px] animate-spin sm:h-5 sm:w-5" aria-hidden="true" />
                ) : (
                  <QrCode className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                )}
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 mt-2 hidden whitespace-nowrap rounded-lg border border-[#C9962E]/45 bg-[#072B29]/95 px-3 py-1.5 text-xs font-medium text-[#FBF8F1] shadow-lg backdrop-blur-sm group-hover/heroqr:block group-focus-within/heroqr:block"
              >
                Tải phiếu mã QR 12 trạm (.docx)
              </span>
            </div>
          </div>

          <div className="max-w-none">
            <h1 className="font-display text-[23px] min-[375px]:text-[26px] sm:text-4xl lg:text-[32px] xl:text-[42px] font-bold leading-[1.2] tracking-tight text-[#FBF8F1] whitespace-normal lg:whitespace-nowrap">
              HỘ CHIẾU DU LỊCH <span className="whitespace-nowrap">HÓA HỌC</span>{' '}
              <span className="whitespace-nowrap">TỈNH NINH BÌNH</span>
            </h1>

            <div className="mt-4 max-w-2xl">
              <p className="text-base md:text-lg leading-relaxed text-[#F3EDDD]">
                Khám phá di sản – Giải mã hóa học – Kết nối tri thức.
              </p>

              <p className="mt-3 text-[15px] md:text-base leading-relaxed text-[#DCEFEA]/90">
                Hành trình liên kết 12 điểm đến thiên nhiên, danh thắng và làng nghề truyền thống
                trên địa bàn tỉnh Ninh Bình qua lăng kính khoa học hóa học hiện đại.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <button
                  type="button"
                  onClick={handleStartJourney}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#C9962E] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#0B3D3A] shadow-sm transition-all duration-300 ease-out hover:bg-[#d8a53d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1] sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  <span>Bắt đầu hành trình</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="group/passport relative inline-flex">
                  <a
                    href="#/ho-chieu"
                    aria-label={`Mở Hộ chiếu — Hộ chiếu của bạn (${progress.stampedCount}/${totalStations} trạm)`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#FBF8F1]/45 bg-[#0B3D3A]/40 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#FBF8F1] backdrop-blur-sm transition-all duration-300 ease-out hover:bg-[#FBF8F1]/12 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] sm:px-4 sm:py-2.5 sm:text-sm"
                  >
                    <Stamp className="h-3.5 w-3.5 text-[#F6EBCB]" aria-hidden="true" />
                    <span>Mở Hộ chiếu</span>
                  </a>

                  <div
                    role="tooltip"
                    className="pointer-events-none absolute top-full left-1/2 z-30 mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#C9962E]/60 bg-[#FBF8F1] px-3 py-1.5 text-xs font-semibold text-[#0B3D3A] shadow-[0_8px_20px_rgba(7,43,41,0.32)] opacity-0 translate-y-1 transition-all duration-150 group-hover/passport:opacity-100 group-hover/passport:translate-y-0 group-focus-within/passport:opacity-100 group-focus-within/passport:translate-y-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-t border-l border-[#C9962E]/60 bg-[#FBF8F1]"
                    />
                    <span>
                      Hộ chiếu của bạn ({progress.stampedCount}/{totalStations} trạm)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Progress Summary Block */}
        <section
          aria-label="Tiến độ hộ chiếu của bạn"
          className="mt-6 rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:mt-8 sm:p-7"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[var(--ink-900)] sm:text-xl">
                  Hộ chiếu của bạn:{' '}
                  <span className="tabular-nums text-[var(--primary-900)]">
                    {progress.stampedCount}/{totalStations} trạm
                  </span>
                </h2>

                <p className="text-sm font-semibold tabular-nums text-[var(--accent-700)] sm:text-base">
                  {progress.totalScore} / {totalMaxScore} điểm
                </p>
              </div>

              <div
                role="progressbar"
                aria-valuenow={progress.stampedCount}
                aria-valuemin={0}
                aria-valuemax={totalStations}
                aria-label="Tiến độ đóng dấu trạm"
                className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#E3DAC3]"
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progressPercent}%`,
                    background: 'linear-gradient(90deg, #137A6F 0%, #C9962E 100%)',
                  }}
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                <span>Đạt từ 60% số điểm mỗi trạm (18/30 điểm) để nhận dấu xác thực di sản.</span>
                <span className="tabular-nums text-[var(--primary-600)]">
                  Hoàn thành {progressPercent}%
                </span>
              </div>
            </div>

            {/* Functional Cluster Filter Tabs */}
            <div
              role="group"
              aria-label="Lọc theo cụm chuyên đề"
              className="flex flex-wrap items-center gap-1.5 rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)] p-1.5"
            >
              <button
                type="button"
                onClick={() => setSelectedCluster('all')}
                className={`min-h-[38px] cursor-pointer rounded-[9px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] sm:text-sm ${
                  selectedCluster === 'all'
                    ? 'bg-[var(--primary-900)] text-[var(--surface-50)]'
                    : 'text-[var(--ink-600)] hover:text-[var(--ink-900)]'
                }`}
              >
                Tất cả (12)
              </button>
              {CLUSTERS.map((cluster) => (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setSelectedCluster(cluster.id)}
                  className={`min-h-[38px] cursor-pointer rounded-[9px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] sm:text-sm ${
                    selectedCluster === cluster.id
                      ? 'bg-[var(--primary-900)] text-[var(--surface-50)]'
                      : 'text-[var(--ink-600)] hover:text-[var(--ink-900)]'
                  }`}
                >
                  {cluster.roman}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Clusters x 4 Stations */}
        <section id="hanh-trinh-12-tram" className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
          {visibleClusters.map((cluster, clusterIndex) => {
            const clusterStations = STATIONS.filter(
              (station) => station.clusterId === cluster.id
            );

            return (
              <div
                key={cluster.id}
                className={`space-y-6 ${
                  clusterIndex > 0 ? 'border-t border-[var(--line)] pt-10 sm:pt-12' : ''
                }`}
              >
                {/* Cluster Header */}
                <div className="border-b border-[var(--line)] pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] sm:text-[14px] font-semibold tracking-wider uppercase"
                        style={{
                          backgroundColor: cluster.tintColor,
                          color: cluster.accentColor,
                        }}
                      >
                        <Atom className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cluster.roman}</span>
                      </span>
                      <span className="text-[13px] sm:text-[14px] font-semibold text-[#0B3D3A]">
                        {cluster.subtitle}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-50)] px-3 py-1 text-xs font-semibold text-[#0B3D3A] shadow-sm">
                      <Stamp className="h-3.5 w-3.5 text-[#C9962E]" aria-hidden="true" />
                      <span>
                        {clusterStations.filter((s) => getStationRecord(s.id).stamped).length}/
                        {clusterStations.length} trạm đã đóng dấu
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-2 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
                    {cluster.name}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-[#4A4A4A]">
                    {cluster.chemistryFocus}
                  </p>
                </div>

                {/* 4 Stations Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {clusterStations.map((station) => {
                    const record = getStationRecord(station.id);
                    const isStamped = record.stamped;
                    const topRidgeClass =
                      cluster.id === 'cum-1'
                        ? 'border-t-[#0B3D3A]'
                        : cluster.id === 'cum-2'
                          ? 'border-t-[#C9962E]'
                          : 'border-t-[#137A6F]';

                    return (
                      <a
                        key={station.id}
                        href={`#/tram/${station.code}`}
                        className={`group flex flex-col overflow-hidden rounded-2xl border-x border-b border-t-4 border-x-[#0B3D3A]/15 border-b-[#0B3D3A]/15 ${topRidgeClass} bg-white shadow-[0_10px_25px_-5px_rgba(11,61,58,0.14),0_4px_0_0_rgba(11,61,58,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-x-[#C9962E]/70 hover:border-b-[#C9962E]/70 hover:shadow-[0_18px_36px_-6px_rgba(11,61,58,0.22),0_6px_0_0_rgba(11,61,58,0.16)] active:translate-y-0 active:shadow-[0_6px_14px_-3px_rgba(11,61,58,0.14),0_2px_0_0_rgba(11,61,58,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]`}
                      >
                        {/* Artwork Cover + Bottom Landmark Overlay */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <StationArtwork station={station} className="h-full w-full" />

                          {/* Deep emerald gradient overlay for crisp text legibility */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B3D3A]/90 via-[#0B3D3A]/30 to-transparent"
                          />

                          {/* Bottom-left overlay: TRẠM XX + landmark address */}
                          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 text-left">
                            <p className="text-[11px] font-bold tracking-wider text-[#C9962E] uppercase drop-shadow-sm">
                              TRẠM {station.code}
                            </p>
                            <p className="mt-0.5 flex items-start gap-1 text-xs font-semibold leading-snug text-white drop-shadow-sm line-clamp-2">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9962E]"
                                aria-hidden="true"
                              />
                              <span>
                                {({
                                  '07': 'Vùng đồng bằng sông Hồng, tỉnh Ninh Bình',
                                  '08': 'Vùng ven biển',
                                  '10': 'Vườn quốc gia Xuân Thủy',
                                  '11': 'Vườn quốc gia Cúc Phương',
                                }[station.code] ?? station.address)}
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between bg-white p-5">
                          <div>
                            <p
                              className="text-xs md:text-[13px] font-semibold tracking-wide"
                              style={{ color: cluster.accentColor }}
                            >
                              {station.subtitle}
                            </p>

                            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[var(--ink-900)] transition-colors group-hover:text-[var(--primary-900)]">
                              {station.title}
                            </h3>

                            <p className="mt-2.5 flex items-start gap-1.5 text-xs md:text-[13px] font-semibold leading-relaxed text-[var(--ink-600)]">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-600)]"
                                aria-hidden="true"
                              />
                              <span>{station.address}</span>
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#0B3D3A]/10 pt-3.5 text-xs md:text-[13px] font-semibold">
                            {isStamped ? (
                              <span className="inline-flex items-center gap-1 font-bold text-[#0B3D3A]">
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-[#C9962E]"
                                  aria-hidden="true"
                                />
                                <span>Đã đóng dấu</span>
                              </span>
                            ) : (
                              <span className="text-[var(--ink-600)]">Chưa đóng dấu</span>
                            )}

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setQrModalStation(station);
                                }}
                                title={`Mã QR & chia sẻ Trạm ${station.code}`}
                                aria-label={`Mở mã QR và chia sẻ Trạm ${station.code}`}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E3DAC3] bg-[#F3EDDD]/85 text-[#0B3D3A] transition-all duration-200 hover:scale-105 hover:border-[#C9962E] hover:bg-[#0B3D3A] hover:text-[#C9962E] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
                              >
                                <QrCode className="h-4 w-4" aria-hidden="true" />
                              </button>

                              <span className="inline-flex items-center gap-1 text-[var(--primary-600)] transition-transform duration-300 ease-out group-hover:translate-x-1">
                                <span>Khám phá</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        {/* Scientific Journey Route Map (12 stations S-curve) */}
        <JourneyRouteMap getStationRecord={getStationRecord} />

        {/* Project Team Introduction Section */}
        <RevealSection
          ariaLabelledby="gioi-thieu-nhom-heading"
          className="mt-16 rounded-[16px] border border-[var(--line)] bg-[var(--surface-100)] p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-[0.12em] text-[var(--accent-700)] uppercase">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Giới thiệu nhóm thực hiện</span>
              </div>

              <h2
                id="gioi-thieu-nhom-heading"
                className="mt-2 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
              >
                Kết nối di sản quê hương với giáo dục STEM Hóa học
              </h2>

              <p className="mt-3 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                Dự án <strong>Hộ Chiếu Du Lịch Hóa Học tỉnh Ninh Bình</strong> được xây dựng nhằm
                biến mỗi danh thắng thiên nhiên, di tích lịch sử và làng nghề truyền thống thành
                một phòng thí nghiệm mở sống động. Học sinh và du khách có thể quét mã QR tại trạm,
                tìm hiểu bản chất phản ứng hóa học, hoàn thành thử thách để tích lũy dấu xác thực
                trên hộ chiếu số của riêng mình.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              {[
                {
                  name: 'Thành viên 01 (Cập nhật họ tên)',
                  role: 'Nghiên cứu nội dung Địa chất – Hóa học',
                  icon: FlaskConical,
                },
                {
                  name: 'Thành viên 02 (Cập nhật họ tên)',
                  role: 'Thiết kế hệ thống QR & Bảo tàng số',
                  icon: QrCode,
                },
                {
                  name: 'Nguyễn Thị Thúy',
                  role: 'Cố vấn chuyên môn STEM',
                  icon: Award,
                },
              ].map((member) => {
                const Icon = member.icon;
                return (
                  <div
                    key={member.role}
                    className="flex items-center gap-4 rounded-2xl border border-[#0B3D3A]/15 bg-[#FFFEFA] p-4 shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCEFEA] text-[#0B3D3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#0B3D3A]">
                        {member.name}
                      </p>
                      <p className="mt-0.5 text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealSection>
      </div>

      {/* Minimalist Footer */}
      <footer className="mt-14 border-t border-[#0B3D3A]/15 bg-[#FBF8F1]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-[#0B3D3A]/70 sm:flex-row sm:items-center sm:px-6 sm:text-sm lg:px-8">
          <p className="font-medium">
            © Nhóm Nghiên Cứu STEM Hóa Học &amp; Di Sản · Hộ Chiếu Du Lịch Hóa Học Tỉnh Ninh Bình
          </p>
          <p className="text-xs font-medium text-[#0B3D3A]/55">
            Khám phá di sản · Giải mã hóa học · Kết nối tri thức
          </p>
        </div>
      </footer>

      <QrModal
        isOpen={qrModalStation !== null}
        onClose={() => setQrModalStation(null)}
        stationCode={qrModalStation?.code ?? '01'}
        stationTitle={qrModalStation?.title ?? ''}
        stationAddress={qrModalStation?.address}
      />
    </div>
  );
}
