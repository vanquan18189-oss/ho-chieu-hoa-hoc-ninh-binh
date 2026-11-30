import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  Award,
  CheckCircle2,
  CircleDashed,
  MapPin,
  QrCode,
  Stamp,
  Users,
} from 'lucide-react';
import { RevealSection } from '../components/RevealSection';
import { HeroSlider } from '../components/HeroSlider';
import { QrDocxDownloadButton } from '../components/QrDocxDownloadButton';
import { QrModal } from '../components/QrModal';
import { StationArtwork } from '../components/StationArtwork';
import { CLUSTERS, STATIONS } from '../data/stations';
import type { ClusterId, PassportProgress, Station, StationPassportRecord } from '../types/station';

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
  const [qrStation, setQrStation] = useState<Station | null>(null);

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
    <div className="pb-24 md:pb-16">
      {/* Hero Slider Section */}
      <HeroSlider onStartJourney={handleStartJourney} />

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Progress Summary Block */}
        <section
          aria-label="Tiến độ hộ chiếu của bạn"
          className="relative z-10 -mt-8 rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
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

            {/* Functional Cluster Filter Tabs + Compact QR Sheet Export */}
            <div className="flex flex-wrap items-center gap-2.5">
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

              <QrDocxDownloadButton tooltipAlign="right" />
            </div>
          </div>
        </section>

        {/* 3 Clusters x 4 Stations */}
        <section id="hanh-trinh-12-tram" className="mt-12 space-y-12 sm:mt-14 sm:space-y-16">
          {visibleClusters.map((cluster) => {
            const clusterStations = STATIONS.filter(
              (station) => station.clusterId === cluster.id
            );

            return (
              <div key={cluster.id} className="space-y-6">
                {/* Cluster Header */}
                <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs md:text-[13px] font-semibold tracking-wider uppercase"
                        style={{
                          backgroundColor: cluster.tintColor,
                          color: cluster.accentColor,
                        }}
                      >
                        <Atom className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cluster.roman}</span>
                      </span>
                      <span className="text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                        {cluster.subtitle}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
                      {cluster.name}
                    </h2>
                    <p className="mt-1.5 max-w-2xl text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                      {cluster.chemistryFocus}
                    </p>
                  </div>

                  <p className="shrink-0 text-xs md:text-[13px] font-semibold tabular-nums text-[var(--ink-600)]">
                    {clusterStations.filter((s) => getStationRecord(s.id).stamped).length}/
                    {clusterStations.length} trạm đã đóng dấu
                  </p>
                </div>

                {/* 4 Stations Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {clusterStations.map((station) => {
                    const record = getStationRecord(station.id);
                    const isStamped = record.stamped;

                    return (
                      <article
                        key={station.id}
                        className={`group relative flex flex-col overflow-hidden rounded-[16px] bg-[var(--surface-50)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#C9962E]/70 hover:shadow-[0_14px_32px_rgba(11,61,58,0.16)] focus-within:ring-2 focus-within:ring-[var(--accent-500)] ${
                          isStamped
                            ? 'border border-[var(--line)]'
                            : 'border border-dashed border-[#CBBF9F]'
                        }`}
                      >
                        {/* Artwork Cover + QR Label */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <StationArtwork station={station} className="h-full w-full" />

                          {/* Top overlay row: QR Code & Stamp status */}
                          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#0B3D3A]/88 px-2.5 py-1 text-xs md:text-[13px] font-semibold tracking-wide text-[#FBF8F1] tabular-nums backdrop-blur-sm">
                              <QrCode className="h-3.5 w-3.5 text-[#C9962E]" aria-hidden="true" />
                              <span>QR {station.code}</span>
                            </span>

                            {isStamped ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F4EA] px-2.5 py-1 text-xs md:text-[13px] font-semibold text-[#2E8B57]">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Đã đóng dấu</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#CBBF9F] bg-[#FBF8F1]/92 px-2.5 py-1 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
                                <CircleDashed
                                  className="h-3.5 w-3.5 text-[#A99C7A]"
                                  aria-hidden="true"
                                />
                                <span>Chưa mở</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                          <div>
                            <p
                              className="text-xs md:text-[13px] font-semibold tracking-wide"
                              style={{ color: cluster.accentColor }}
                            >
                              {station.subtitle}
                            </p>

                            <h3 className="mt-1 font-display text-lg font-bold text-[var(--ink-900)] transition-colors group-hover:text-[var(--primary-900)]">
                              <a
                                href={`#/tram/${station.code}`}
                                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none"
                              >
                                {station.title}
                              </a>
                            </h3>

                            <p className="mt-2 flex items-start gap-1.5 text-xs md:text-[13px] font-semibold leading-relaxed text-[var(--ink-600)]">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-600)]"
                                aria-hidden="true"
                              />
                              <span>{station.address}</span>
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3 text-xs md:text-[13px] font-semibold">
                            <span className="tabular-nums text-[var(--accent-700)]">
                              {record.bestScore > 0 ? `${record.bestScore}/30 điểm` : 'Tối đa 30 điểm'}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  setQrStation(station);
                                }}
                                aria-label={`Mở mã QR và liên kết chia sẻ Trạm QR ${station.code}`}
                                title="Mã QR & chia sẻ trạm"
                                className="relative z-10 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E3DAC3] bg-[#FBF8F1] text-[#0B3D3A] shadow-xs transition-all duration-200 hover:border-[#C9962E] hover:bg-[#F3EDDD] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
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
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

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

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/60 hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)]">
                <Award className="h-5 w-5 text-[var(--primary-600)]" aria-hidden="true" />
                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-[var(--primary-900)]">
                  3 Cụm · 12 Trạm
                </p>
                <p className="mt-1 text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                  Vật chất · Cấu trúc · Chuyển hóa tại tỉnh Ninh Bình
                </p>
              </div>

              <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/60 hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)]">
                <Stamp className="h-5 w-5 text-[var(--accent-700)]" aria-hidden="true" />
                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-[var(--primary-900)]">
                  360 Điểm
                </p>
                <p className="mt-1 text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                  Lưu điểm cao nhất từng trạm và mở khóa trọn bộ con dấu
                </p>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>

      <QrModal
        isOpen={qrStation !== null}
        onClose={() => setQrStation(null)}
        stationCode={qrStation?.code ?? ''}
        stationTitle={qrStation?.title ?? ''}
        stationAddress={qrStation?.address}
      />
    </div>
  );
}
