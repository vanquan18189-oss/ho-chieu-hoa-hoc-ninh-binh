import { ArrowLeft, ArrowRight, Compass, MapPin } from 'lucide-react';
import { CLUSTERS, STATIONS } from '../data/stations';

export function MapPage() {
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
          <p className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Lộ trình di sản 12 trạm</span>
          </p>
          <h1 className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
            Bản đồ Hành trình Hóa học tỉnh Ninh Bình
          </h1>
          <p className="mt-2 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
            Lộ trình tương tác chi tiết sẽ được hoàn thiện ở bước tiếp theo. Bạn có thể chọn nhanh từng trạm theo 3 cụm dưới đây.
          </p>
        </div>

        <div className="mt-6 space-y-6">
          {CLUSTERS.map((cluster) => {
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
                  {stations.map((station) => (
                    <a
                      key={station.id}
                      href={`#/tram/${station.code}`}
                      className="group flex items-center justify-between gap-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)] active:scale-[0.98]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
                          QR {station.code} · {station.subtitle}
                        </p>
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
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
