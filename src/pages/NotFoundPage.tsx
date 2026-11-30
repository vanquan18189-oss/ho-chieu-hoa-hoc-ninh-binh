import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  invalidPath?: string;
}

export function NotFoundPage({ invalidPath }: NotFoundPageProps) {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#CBBF9F] bg-[var(--surface-100)] text-[var(--primary-900)]">
        <Compass className="h-8 w-8 text-[var(--accent-700)]" aria-hidden="true" />
      </div>

      <p className="mt-5 text-xs md:text-[13px] font-semibold tracking-widest text-[var(--accent-700)] uppercase">
        Lỗi 404 · Không tìm thấy trạm
      </p>

      <h1 className="mt-2 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]">
        Mã trạm hoặc đường dẫn không hợp lệ
      </h1>

      <p className="mt-3 max-w-md text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
        {invalidPath
          ? `Đường dẫn "${invalidPath}" không thuộc hệ thống 12 trạm từ QR 01 đến QR 12 của Hộ chiếu Du lịch Hóa học tỉnh Ninh Bình.`
          : 'Rất tiếc, trạm di sản bạn đang tìm kiếm không tồn tại trong hệ thống.'}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[var(--primary-900)] px-5 py-2.5 text-sm font-semibold text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang chủ</span>
        </a>

        <a
          href="#/ban-do"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-900)] transition-all duration-300 ease-out hover:bg-[var(--surface-100)] active:scale-[0.98]"
        >
          <span>Xem bản đồ 12 trạm</span>
        </a>
      </div>
    </div>
  );
}
