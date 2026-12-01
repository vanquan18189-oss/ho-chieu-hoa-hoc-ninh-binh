import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, Layers, MapPin, QrCode, Share2, X } from 'lucide-react';
import QRCode from 'qrcode';

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  stationCode: string;
  stationTitle: string;
  stationAddress?: string;
  clusterLabel?: string;
}

export function QrModal({
  isOpen,
  onClose,
  stationCode,
  stationTitle,
  stationAddress,
  clusterLabel,
}: QrModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const stationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/tram/${stationCode}`
      : `#/tram/${stationCode}`;

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      setDownloaded(false);
      setShareFeedback(null);
      return;
    }

    let cancelled = false;
    QRCode.toDataURL(stationUrl, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0B3D3A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl('');
        }
      });

    document.body.classList.add('overflow-hidden');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelled = true;
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, stationUrl]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const copyTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.className = 'fixed -left-[9999px] top-0 opacity-0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(stationUrl);
    if (ok) {
      setCopied(true);
      setShareFeedback(null);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadPng = async () => {
    let url = qrDataUrl;
    if (!url) {
      url = await QRCode.toDataURL(stationUrl, {
        width: 640,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#0B3D3A',
          light: '#FFFFFF',
        },
      });
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = `Ma-QR-Tram-${stationCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const handleQuickShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `QR ${stationCode} · ${stationTitle}`,
          text: `Khám phá Trạm QR ${stationCode} – ${stationTitle} trong Hộ chiếu Du lịch Hóa học tỉnh Ninh Bình`,
          url: stationUrl,
        });
        setShareFeedback('Đã mở hộp thoại chia sẻ.');
        window.setTimeout(() => setShareFeedback(null), 2400);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    const ok = await copyTextToClipboard(stationUrl);
    if (ok) {
      setCopied(true);
      setShareFeedback('Trình duyệt chưa hỗ trợ chia sẻ trực tiếp — đã sao chép liên kết trạm!');
      window.setTimeout(() => {
        setCopied(false);
        setShareFeedback(null);
      }, 2800);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#0B3D3A]/72 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-page-enter relative my-auto w-full max-w-md rounded-[20px] border-2 border-[#C9962E]/65 bg-[#FBF8F1] p-5 text-[#17262B] shadow-[0_24px_60px_rgba(11,61,58,0.35)] sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold tracking-wider text-[#8A6414] uppercase">
              <QrCode className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
              <span>MÃ QR TRẠM {stationCode}</span>
            </p>

            {clusterLabel && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#0B3D3A]/15 bg-[#DCEFEA] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0B3D3A] uppercase">
                <Layers className="h-3 w-3 shrink-0 text-[#137A6F]" aria-hidden="true" />
                <span>{clusterLabel}</span>
              </p>
            )}

            <h2
              id="qr-modal-title"
              className="mt-1.5 font-display text-xl font-bold leading-snug text-[#0B3D3A]"
            >
              {stationTitle}
            </h2>

            {stationAddress && (
              <p className="mt-1 flex items-start gap-1.5 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#137A6F]" aria-hidden="true" />
                <span>{stationAddress}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            title="Đóng"
            aria-label="Đóng hộp thoại mã QR"
            className="flex min-h-[40px] min-w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[#0B3D3A]/15 bg-[#F3EDDD] text-[#0B3D3A] transition-all duration-200 hover:border-[#C9962E] hover:bg-[#e7dfc9] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scannable QR Preview */}
        <div className="mt-5 flex flex-col items-center rounded-[16px] border-2 border-[#0B3D3A]/20 bg-white p-5 shadow-sm ring-2 ring-[#C9962E]/20">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`Mã QR Trạm ${stationCode} - ${stationTitle}`}
              className="h-52 w-52 rounded-lg object-contain"
            />
          ) : (
            <div className="flex h-52 w-52 items-center justify-center rounded-lg bg-[#FBF8F1] text-xs font-semibold text-[#4A5B60]">
              Đang tạo mã QR...
            </div>
          )}
          <p className="mt-3 text-center text-xs md:text-[13px] font-semibold text-[#4A5B60]">
            Quét mã bằng camera điện thoại để mở trực tiếp{' '}
            <strong className="text-[#0B3D3A]">Trạm {stationCode}</strong>
          </p>
        </div>

        {/* Station Link Box */}
        <div className="mt-4 rounded-[12px] border border-[#E3DAC3] bg-[#F3EDDD] p-3">
          <p className="text-xs md:text-[13px] font-semibold text-[#4A5B60]">
            Đường dẫn trực tiếp của trạm
          </p>
          <p className="mt-1 break-all font-mono text-xs text-[#0B3D3A]">{stationUrl}</p>
        </div>

        {/* Inline Share Feedback */}
        {shareFeedback && (
          <p
            role="status"
            className="mt-3 rounded-[10px] border border-[#2E8B57]/35 bg-[#E4F4EA] px-3 py-2 text-xs font-semibold text-[#2E8B57]"
          >
            {shareFeedback}
          </p>
        )}

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#C9962E] px-4 py-2.5 text-sm font-bold text-[#0B3D3A] shadow-xs transition-all duration-200 hover:bg-[#d8a53d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A]"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4 text-[#0B3D3A]" aria-hidden="true" />
                <span>Đã tải Ma-QR-Tram-{stationCode}.png</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 text-[#0B3D3A]" aria-hidden="true" />
                <span>Tải mã QR (.png)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#0B3D3A] px-4 py-2.5 text-sm font-semibold text-[#FBF8F1] transition-all duration-200 hover:bg-[#137A6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#86efac]" aria-hidden="true" />
                <span>Đã sao chép liên kết</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#C9962E]" aria-hidden="true" />
                <span>Sao chép liên kết</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleQuickShare}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#E3DAC3] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D3A] transition-all duration-200 hover:border-[#C9962E] hover:bg-[#F3EDDD] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
          >
            <Share2 className="h-4 w-4 text-[#137A6F]" aria-hidden="true" />
            <span>Chia sẻ nhanh...</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#0B3D3A]/20 bg-[#F3EDDD] px-4 py-2.5 text-sm font-semibold text-[#0B3D3A] transition-all duration-200 hover:border-[#0B3D3A]/40 hover:bg-[#e7dfc9] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
          >
            <span>Đóng</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
