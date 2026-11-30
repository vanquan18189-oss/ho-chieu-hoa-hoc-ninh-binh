import { useEffect, useState } from 'react';
import { Check, Copy, QrCode, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  stationCode: string;
  stationTitle: string;
}

export function QrModal({ isOpen, onClose, stationCode, stationTitle }: QrModalProps) {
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

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `#/tram/${stationCode}`;

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(currentUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Fallback via temporary textarea if clipboard API is restricted
      try {
        const textarea = document.createElement('textarea');
        textarea.value = currentUrl;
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
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B3D3A]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-6 shadow-heritage sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>Mã QR Trạm {stationCode}</span>
            </p>
            <h2
              id="qr-modal-title"
              className="mt-1 font-display text-xl font-bold text-[var(--ink-900)]"
            >
              {stationTitle}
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

        <div className="mt-5 flex flex-col items-center rounded-[16px] border border-[var(--line)] bg-white p-5">
          <QRCodeSVG
            value={currentUrl}
            size={200}
            bgColor="#FFFFFF"
            fgColor="#0B3D3A"
            level="M"
          />
          <p className="mt-3 text-center text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
            Quét mã bằng camera điện thoại để mở trực tiếp trạm{' '}
            <strong className="text-[var(--primary-900)]">QR {stationCode}</strong>
          </p>
        </div>

        <div className="mt-4 rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)] p-3">
          <p className="text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">Liên kết trạm hiện tại</p>
          <p className="mt-1 break-all font-mono text-xs text-[var(--ink-900)]">{currentUrl}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[var(--primary-900)] px-5 py-2.5 text-sm font-semibold text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)] sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#86efac]" aria-hidden="true" />
                <span>Đã sao chép liên kết</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[var(--accent-500)]" aria-hidden="true" />
                <span>Sao chép liên kết</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
