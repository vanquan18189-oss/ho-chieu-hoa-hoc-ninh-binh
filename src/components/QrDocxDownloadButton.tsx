import { useState } from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import { exportAllStationsQrDocx } from '../utils/exportQrDocx';

interface QrDocxDownloadButtonProps {
  tooltipAlign?: 'left' | 'right' | 'center';
}

export function QrDocxDownloadButton({
  tooltipAlign = 'right',
}: QrDocxDownloadButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await exportAllStationsQrDocx();
      setIsDone(true);
      window.setTimeout(() => setIsDone(false), 2200);
    } finally {
      setIsExporting(false);
    }
  };

  const tooltipPositionClass =
    tooltipAlign === 'left'
      ? 'left-0'
      : tooltipAlign === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'right-0';

  return (
    <div className="group/docx relative inline-flex shrink-0">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isExporting}
        aria-label="Tải phiếu mã QR 12 trạm (.docx)"
        title="Tải phiếu mã QR 12 trạm (.docx)"
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-[#C9962E] bg-[#FBF8F1] text-[#0B3D3A] shadow-xs transition-all duration-200 hover:bg-[#F3EDDD] hover:border-[#8A6414] active:scale-[0.95] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
      >
        {isExporting ? (
          <Loader2 className="h-4 w-4 animate-spin text-[#0B3D3A]" aria-hidden="true" />
        ) : isDone ? (
          <Check className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4 text-[#0B3D3A]" aria-hidden="true" />
        )}
      </button>

      {/* Compact hover/focus tooltip */}
      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-30 mb-2 hidden whitespace-nowrap rounded-[8px] border border-[#C9962E]/60 bg-[#0B3D3A] px-2.5 py-1.5 text-xs font-semibold text-[#FBF8F1] shadow-md transition-opacity duration-150 group-hover/docx:block group-focus-within/docx:block ${tooltipPositionClass}`}
      >
        Tải phiếu mã QR 12 trạm (.docx)
      </span>
    </div>
  );
}
