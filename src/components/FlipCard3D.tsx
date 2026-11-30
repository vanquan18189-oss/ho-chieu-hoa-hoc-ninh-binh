import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import type { FlashcardItem } from '../types/station';

interface FlipCard3DProps {
  flashcards: FlashcardItem[];
  stationCode: string;
}

export function FlipCard3D({ flashcards, stationCode }: FlipCard3DProps) {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const visibleCards = flashcards.slice(0, 3);

  const toggleCard = (id: string) => {
    setFlippedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (visibleCards.length === 0) {
    return (
      <div className="rounded-[16px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/60 p-6 text-center">
        <p className="text-sm font-semibold text-[var(--ink-900)]">
          3 thẻ ghi nhớ CHEM-FLIP của Trạm QR {stationCode} đang chờ nạp nội dung chi tiết.
        </p>
        <p className="mt-1 text-xs text-[var(--ink-600)]">
          Bộ thẻ lật 3D sẽ tự động hiển thị ngay khi dữ liệu trạm được cập nhật.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {visibleCards.map((card, index) => {
        const isFlipped = Boolean(flippedMap[card.id]);
        const cardNumber = String(index + 1).padStart(2, '0');

        return (
          <div key={card.id} className="perspective-1000">
            <button
              type="button"
              onClick={() => toggleCard(card.id)}
              aria-pressed={isFlipped}
              aria-label={`Thẻ ghi nhớ ${card.label || cardNumber}: ${card.front}. ${
                isFlipped ? 'Đang xem mặt đáp án, nhấn để lật lại.' : 'Nhấn để lật xem đáp án.'
              }`}
              className="group relative block min-h-[230px] w-full cursor-pointer text-left transition-all duration-300 ease-out hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] sm:min-h-[250px]"
            >
              <div
                className={`preserve-3d ${
                  stationCode === '12' ? 'flip-transition-650' : 'flip-transition'
                } relative h-full min-h-[230px] w-full sm:min-h-[250px] ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Mặt trước: nền giấy kem #F3EDDD, viền vàng đồng #C9962E */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[16px] border-2 border-[#C9962E] bg-[#F3EDDD] p-5 shadow-heritage transition-all duration-300 ease-out group-hover:border-[#dfb046] group-hover:shadow-[0_14px_32px_rgba(11,61,58,0.16)]">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display font-bold tabular-nums text-[#8A6414] ${
                        card.label ? 'text-sm md:text-base' : 'text-xl'
                      }`}
                    >
                      {card.label || cardNumber}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
                      <RotateCw className="h-3.5 w-3.5 text-[#8A6414] transition-transform duration-300 ease-out group-hover:rotate-45" aria-hidden="true" />
                      <span>Chạm để lật</span>
                    </span>
                  </div>

                  <p className="my-3 text-[15px] md:text-base font-medium leading-relaxed text-[#17262B]">
                    {card.front}
                  </p>

                  <div className="border-t border-[#E3DAC3] pt-2.5 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
                    {card.hint ? `Gợi ý: ${card.hint}` : 'CHEM-FLIP · Câu hỏi gợi mở'}
                  </div>
                </div>

                {/* Mặt sau: nền xanh ngọc đậm #0B3D3A, chữ trắng kem #FBF8F1 */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[16px] border-2 border-[#137A6F] bg-[#0B3D3A] p-5 text-[#FBF8F1] shadow-heritage transition-all duration-300 ease-out group-hover:border-[#C9962E] group-hover:shadow-[0_14px_32px_rgba(11,61,58,0.18)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase tabular-nums">
                      {card.label ? `${card.label} · Giải mã` : `Thẻ ${cardNumber} · Giải mã`}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs md:text-[13px] font-semibold text-[#DCEFEA]">
                      <RotateCw className="h-3.5 w-3.5 text-[#C9962E] transition-transform duration-300 ease-out group-hover:rotate-45" aria-hidden="true" />
                      <span>Lật lại</span>
                    </span>
                  </div>

                  <p className="my-3 text-[15px] md:text-base font-medium leading-relaxed text-[#FBF8F1]">
                    {card.back}
                  </p>

                  <div className="border-t border-[#137A6F]/60 pt-2.5 text-xs md:text-[13px] font-semibold text-[#DCEFEA]">
                    Trạm QR {stationCode} · Kiến thức cốt lõi
                  </div>
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
