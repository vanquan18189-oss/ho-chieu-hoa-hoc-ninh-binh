import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, MapPin } from 'lucide-react';
import { JourneyRouteMap } from '../components/JourneyRouteMap';
import { CLUSTERS, STATIONS } from '../data/stations';
import type { ClusterId, StationPassportRecord } from '../types/station';

interface MapPageProps {
  getStationRecord: (stationId: string) => StationPassportRecord;
}

const CLUSTER_FILTER_TABS: { id: 'all' | ClusterId; label: string }[] = [
  { id: 'all', label: 'Tất cả (12)' },
  { id: 'cum-1', label: 'Cụm 01' },
  { id: 'cum-2', label: 'Cụm 02' },
  { id: 'cum-3', label: 'Cụm 03' },
];

export function MapPage({ getStationRecord }: MapPageProps) {
  const [selectedCluster, setSelectedCluster] = useState<'all' | ClusterId>('all');

  const visibleClusters =
    selectedCluster === 'all'
      ? CLUSTERS
      : CLUSTERS.filter((cluster) => cluster.id === selectedCluster);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6 lg:px-8 md:pb-16">
      <div className="mb-6">
        <a
          href="#/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-2 text-sm font-semibold text-[var(--primary-900)] transition-all duration-300 ease-out hover:bg-[var(--surface-100)] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang chủ</span>
        </a>
      </div>

      {/* Page Header & Cluster Filter Buttons */}
      <section className="mb-7 flex flex-col gap-5 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#C9962E] uppercase">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>BẢN ĐỒ TƯƠNG TÁC 12 TRẠM</span>
          </p>
          <h1 className="mt-1.5 font-display text-[26px] md:text-[34px] font-bold text-[#0B3D3A]">
            Bản đồ hành trình di sản
          </h1>
          <p className="mt-2 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
            Theo dõi toàn tuyến hành trình hóa học 12 trạm tại tỉnh Ninh Bình, lọc theo cụm chuyên đề
            và chọn trực tiếp trạm bất kỳ để mở nội dung khám phá.
          </p>
        </div>

        <div
          role="group"
          aria-label="Lọc trạm theo cụm trên bản đồ"
          className="flex flex-wrap items-center gap-1.5 self-start rounded-[14px] border border-[var(--line)] bg-[var(--surface-100)] p-1.5 lg:self-auto"
        >
          {CLUSTER_FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCluster(tab.id)}
              className={`min-h-[38px] cursor-pointer rounded-[10px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] sm:text-sm ${
                selectedCluster === tab.id
                  ? 'bg-[#0B3D3A] text-[#FBF8F1] shadow-xs'
                  : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive 12-Station Continuous Winding Route Map */}
      <JourneyRouteMap
        getStationRecord={getStationRecord}
        selectedCluster={selectedCluster}
        showSectionHeader={false}
      />

      {/* Station Directory List Grouped by Cluster */}
      <section className="mt-8 rounded-[20px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-8">
        <div className="space-y-6">
          {visibleClusters.map((cluster) => {
            const stations = STATIONS.filter((s) => s.clusterId === cluster.id);
            return (
              <div
                key={cluster.id}
                className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-100)]/70 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className="font-display text-lg font-bold"
                    style={{ color: cluster.accentColor }}
                  >
                    {cluster.roman} — {cluster.name}
                  </h2>
                  <span className="text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                    {cluster.subtitle}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {stations.map((station) => {
                    const isStamped = getStationRecord(station.id).stamped;

                    return (
                      <a
                        key={station.id}
                        href={`#/tram/${station.code}`}
                        className="group flex items-center justify-between gap-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)] active:scale-[0.98]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
                              QR {station.code} · {station.subtitle}
                            </p>
                            {isStamped && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEFEA] px-2 py-0.5 text-[11px] font-bold text-[#0B3D3A]">
                                <CheckCircle2
                                  className="h-3 w-3 text-[#C9962E]"
                                  aria-hidden="true"
                                />
                                <span>Đã đóng dấu</span>
                              </span>
                            )}
                          </div>
                          <p className="truncate font-display text-base font-bold text-[var(--ink-900)]">
                            {station.title}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 truncate text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span className="truncate">{station.address}</span>
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[var(--primary-600)] transition-transform duration-300 ease-out group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
