import { useState } from 'react';
import { ArrowLeft, CheckCircle2, CircleDashed, RotateCcw, Stamp } from 'lucide-react';
import { QrDocxDownloadButton } from '../components/QrDocxDownloadButton';
import { STATIONS } from '../data/stations';
import type { PassportProgress, StationPassportRecord } from '../types/station';

interface PassportPageProps {
  progress: PassportProgress;
  totalMaxScore: number;
  totalStations: number;
  maxScorePerStation: number;
  getStationRecord: (stationId: string) => StationPassportRecord;
  onResetPassport: () => void;
}

export function PassportPage({
  progress,
  totalMaxScore,
  totalStations,
  maxScorePerStation,
  getStationRecord,
  onResetPassport,
}: PassportPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const progressPercent = Math.min(
    100,
    Math.round((progress.stampedCount / Math.max(1, totalStations)) * 100)
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 pb-24 sm:px-6 lg:px-8 md:pb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href="#/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-2 text-sm font-semibold text-[var(--primary-900)] transition-all duration-300 ease-out hover:bg-[var(--surface-100)] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang chủ</span>
        </a>

        <div className="flex flex-wrap items-center gap-2.5">
          <QrDocxDownloadButton tooltipAlign="right" />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-2 text-sm font-semibold text-[var(--ink-600)] transition-all duration-300 ease-out hover:border-[#C2553A] hover:text-[#C2553A] active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Đặt lại hộ chiếu</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-[12px] border border-[#C2553A]/35 bg-[#FBE9E3] px-3 py-1.5">
              <span className="text-xs font-semibold text-[#C2553A]">
                Xóa toàn bộ điểm và dấu trạm?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetPassport();
                  setConfirmReset(false);
                }}
                className="cursor-pointer rounded-[8px] bg-[#C2553A] px-3 py-1.5 text-xs font-bold text-white transition-all duration-300 ease-out active:scale-[0.98]"
              >
                Xác nhận
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-[8px] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ink-900)] transition-all duration-300 ease-out active:scale-[0.98]"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-6 shadow-heritage sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div>
            <p className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
              <Stamp className="h-4 w-4" aria-hidden="true" />
              <span>Hộ chiếu số cá nhân</span>
            </p>
            <h1 className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
              Bộ sưu tập Dấu Trạm Ninh Bình
            </h1>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-display text-2xl font-bold tabular-nums text-[var(--primary-900)]">
              {progress.stampedCount}/{totalStations} trạm
            </p>
            <p className="text-sm font-semibold tabular-nums text-[var(--accent-700)]">
              {progress.totalScore} / {totalMaxScore} điểm
            </p>
          </div>
        </div>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#E3DAC3]">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #137A6F 0%, #C9962E 100%)',
            }}
          />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {STATIONS.map((station) => {
            const record = getStationRecord(station.id);
            return (
              <a
                key={station.id}
                href={`#/tram/${station.code}`}
                className={`flex flex-col justify-between rounded-[16px] p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-heritage active:scale-[0.98] ${
                  record.stamped
                    ? 'border border-[#2E8B57]/40 bg-[#E4F4EA]/60 hover:bg-[#E4F4EA]'
                    : 'border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/60 hover:border-[#C9962E]/70 hover:bg-[var(--surface-100)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--primary-900)]">
                    QR {station.code}
                  </span>
                  {record.stamped ? (
                    <CheckCircle2 className="h-5 w-5 text-[#2E8B57]" aria-hidden="true" />
                  ) : (
                    <CircleDashed className="h-5 w-5 text-[#A99C7A]" aria-hidden="true" />
                  )}
                </div>

                <div className="mt-3">
                  <h2 className="font-display text-[15px] md:text-base font-bold text-[var(--ink-900)]">
                    {station.title}
                  </h2>
                  <p className="mt-0.5 text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                    {station.subtitle}
                  </p>
                </div>

                <p className="mt-3 text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
                  {record.bestScore} / {maxScorePerStation} điểm
                </p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
