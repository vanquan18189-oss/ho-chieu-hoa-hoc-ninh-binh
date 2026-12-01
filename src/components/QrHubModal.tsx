import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, QrCode, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { STATIONS } from '../data/stations';

interface QrHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QrHubModal({ isOpen, onClose }: QrHubModalProps) {
  const [selectedCode, setSelectedCode] = useState<string>('01');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeStation =
    STATIONS.find((station) => station.code === selectedCode) ?? STATIONS[0];

  const stationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/tram/${activeStation.code}`
      : `#/tram/${activeStation.code}`;

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(stationUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = stationUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-hub-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B3D3A]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>Phiếu mã QR 12 Trạm Di Sản</span>
            </p>
            <h2
              id="qr-hub-modal-title"
              className="mt-1 font-display text-xl font-bold text-[var(--ink-900)]"
            >
              QR {activeStation.code} · {activeStation.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại mã QR"
            className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)] text-[var(--ink-900)] transition-all duration-300 ease-out hover:bg-[#e7dfc9] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Station Selector */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--ink-600)] uppercase">
            Chọn nhanh mã QR theo trạm
          </p>
          <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
            {STATIONS.map((station) => {
              const isSelected = station.code === activeStation.code;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => {
                    setSelectedCode(station.code);
                    setCopied(false);
                  }}
                  className={`min-h-[38px] cursor-pointer rounded-[10px] border text-xs font-bold tabular-nums transition-all duration-200 active:scale-[0.97] ${
                    isSelected
                      ? 'border-[#0B3D3A] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                      : 'border-[var(--line)] bg-[var(--surface-100)] text-[var(--ink-900)] hover:border-[#C9962E]'
                  }`}
                >
                  QR {station.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* QR Code Preview */}
        <div className="mt-4 flex flex-col items-center rounded-[16px] border border-[var(--line)] bg-white p-5">
          <QRCodeSVG
            value={stationUrl}
            size={184}
            bgColor="#FFFFFF"
            fgColor="#0B3D3A"
            level="M"
          />
          <p className="mt-3 text-center text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
            Quét bằng camera điện thoại để truy cập nhanh{' '}
            <strong className="text-[var(--primary-900)]">Trạm QR {activeStation.code}</strong>
          </p>
          <p className="mt-1 text-center text-xs text-[var(--ink-600)]">
            {activeStation.address}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-900)] transition-all duration-300 ease-out hover:border-[#C9962E] active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                <span>Đã sao chép liên kết</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[var(--accent-700)]" aria-hidden="true" />
                <span>Sao chép liên kết</span>
              </>
            )}
          </button>

          <a
            href={`#/tram/${activeStation.code}`}
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[var(--primary-900)] px-5 py-2.5 text-sm font-semibold text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98]"
          >
            <span>Mở Trạm QR {activeStation.code}</span>
            <ArrowRight className="h-4 w-4 text-[var(--accent-500)]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
