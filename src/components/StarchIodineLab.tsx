import { useState } from 'react';
import {
  Droplets,
  Flame,
  FlaskConical,
  Info,
  RotateCcw,
  Snowflake,
  Thermometer,
} from 'lucide-react';
import { RevealSection } from './RevealSection';

type LabStage = 'initial' | 'iodine' | 'heated' | 'cooled';

interface StageConfig {
  id: LabStage;
  stepNumber: string;
  shortLabel: string;
  temperature: string;
  statusTitle: string;
  colorLabel: string;
  explanation: string;
  liquidTopColor: string;
  liquidMainColor: string;
  liquidBottomColor: string;
  badgeClass: string;
}

const STAGE_CONFIG: Record<LabStage, StageConfig> = {
  initial: {
    id: 'initial',
    stepNumber: '01',
    shortLabel: 'Ban đầu',
    temperature: '25°C',
    statusTitle: 'Hồ tinh bột ban đầu (chưa thêm iodine)',
    colorLabel: 'Trắng đục / mờ nhẹ',
    explanation:
      'Dung dịch hồ tinh bột có màu trắng đục, hơi mờ nhẹ do các hạt tinh bột đã trương nở trong nước và chưa có sự tương tác với dung dịch iodine.',
    liquidTopColor: '#F7F4EA',
    liquidMainColor: '#EDE7D6',
    liquidBottomColor: '#DFD7C1',
    badgeClass: 'border-[#D9CEB0] bg-[#FBF8F1] text-[#0B3D3A]',
  },
  iodine: {
    id: 'iodine',
    stepNumber: '02',
    shortLabel: 'Thêm iodine (25°C)',
    temperature: '25°C',
    statusTitle: 'Thêm dung dịch iodine ở nhiệt độ phòng',
    colorLabel: 'Xanh tím đậm đặc trưng',
    explanation:
      'Dung dịch chuyển sang màu xanh tím đậm đặc trưng. Phân tử amylose trong tinh bột có cấu trúc xoắn lò xo đã giữ các ion polyiodide bên trong vòng xoắn, tạo nên phức chất hấp thụ ánh sáng mạnh.',
    liquidTopColor: '#3E2B85',
    liquidMainColor: '#26175E',
    liquidBottomColor: '#170D40',
    badgeClass: 'border-[#3E2B85]/30 bg-[#ECE8FA] text-[#26175E]',
  },
  heated: {
    id: 'heated',
    stepNumber: '03',
    shortLabel: 'Đun nóng',
    temperature: '~85°C',
    statusTitle: 'Đun nóng hệ hồ tinh bột – iodine',
    colorLabel: 'Nhạt dần / mất màu tạm thời',
    explanation:
      'Khi gia nhiệt, dao động nhiệt làm cấu trúc xoắn của amylose giãn duỗi ra, liên kết yếu với các ion polyiodide bị phá vỡ khiến màu xanh tím nhạt dần hoặc biến mất tạm thời.',
    liquidTopColor: '#F5EFE0',
    liquidMainColor: '#ECE4CF',
    liquidBottomColor: '#DFD5BB',
    badgeClass: 'border-[#C9962E]/40 bg-[#FDF5E4] text-[#8A6414]',
  },
  cooled: {
    id: 'cooled',
    stepNumber: '04',
    shortLabel: 'Để nguội',
    temperature: '25°C',
    statusTitle: 'Để nguội trở lại nhiệt độ phòng',
    colorLabel: 'Xanh tím xuất hiện trở lại',
    explanation:
      'Khi dung dịch nguội dần về nhiệt độ phòng, mạch amylose co xoắn trở lại và tái tương tác với lượng iodine vẫn còn trong hệ, làm màu xanh tím xuất hiện trở lại.',
    liquidTopColor: '#473394',
    liquidMainColor: '#2E1E6E',
    liquidBottomColor: '#1C114A',
    badgeClass: 'border-[#2E1E6E]/30 bg-[#ECE8FA] text-[#2E1E6E]',
  },
};

const STAGE_ORDER: LabStage[] = ['initial', 'iodine', 'heated', 'cooled'];

export function StarchIodineLab() {
  const [stage, setStage] = useState<LabStage>('initial');
  const current = STAGE_CONFIG[stage];

  const canAddIodine = stage === 'initial';
  const canHeat = stage === 'iodine' || stage === 'cooled';
  const canCool = stage === 'heated';
  const canReset = stage !== 'initial';

  return (
    <RevealSection
      ariaLabelledby="starch-iodine-lab-heading"
      className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
            <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Thí nghiệm tương tác · Hóa học tinh bột</span>
          </div>
          <h2
            id="starch-iodine-lab-heading"
            className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
          >
            Hồ tinh bột &amp; Dung dịch Iodine
          </h2>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs md:text-[13px] font-semibold tabular-nums transition-colors duration-300 ${current.badgeClass}`}
        >
          <Thermometer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Nhiệt độ: {current.temperature}</span>
        </span>
      </div>

      {/* Thanh tiến trình 4 trạng thái */}
      <div
        aria-label="Các bước thí nghiệm hồ tinh bột và iodine"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {STAGE_ORDER.map((key) => {
          const item = STAGE_CONFIG[key];
          const isActive = stage === key;
          return (
            <div
              key={key}
              className={`rounded-[10px] border px-3 py-2 text-left transition-all duration-300 ${
                isActive
                  ? 'border-[#C9962E] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                  : 'border-[#E3DAC3] bg-[#FBF8F1] text-[#4A5B60]'
              }`}
            >
              <p
                className={`text-[11px] font-bold tracking-wider uppercase tabular-nums ${
                  isActive ? 'text-[#E3C16E]' : 'text-[#8A6414]'
                }`}
              >
                Bước {item.stepNumber}
              </p>
              <p className="mt-0.5 text-xs md:text-[13px] font-semibold leading-snug">
                {item.shortLabel}
              </p>
            </div>
          );
        })}
      </div>

      {/* Khối mô phỏng chính */}
      <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-[14px] border border-[#E3DAC3] bg-[#FBF8F1] p-4 sm:p-6 lg:grid-cols-12">
        {/* Cột trái: Minh họa cốc thí nghiệm bằng SVG */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[270px] flex-col items-center rounded-[14px] border border-[#E3DAC3] bg-white px-5 pt-5 pb-4 shadow-[0_6px_18px_rgba(11,61,58,0.06)]">
            <svg
              viewBox="0 0 220 235"
              role="img"
              aria-label={`Minh họa cốc hồ tinh bột ở trạng thái ${current.shortLabel}: ${current.colorLabel}`}
              className="h-auto w-full max-w-[210px]"
            >
              <defs>
                <clipPath id="beaker-interior-clip">
                  <path d="M54 48 L166 48 L166 164 Q166 176 154 176 L66 176 Q54 176 54 164 Z" />
                </clipPath>
              </defs>

              {/* Biểu tượng giọt iodine khi mới thêm */}
              <g
                className={`transition-opacity duration-500 ${
                  stage === 'iodine' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <path
                  d="M110 10 C110 10 118 22 118 27 A8 8 0 1 1 102 27 C102 22 110 10 110 10 Z"
                  fill="#B86E14"
                />
                <circle cx="107" cy="26" r="2" fill="#FDE6B6" opacity="0.8" />
                <text
                  x="126"
                  y="28"
                  fill="#8A6414"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  I₂ / KI
                </text>
              </g>

              {/* Hơi ấm nhẹ khi đun nóng */}
              <g
                className={`transition-opacity duration-500 ${
                  stage === 'heated' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <path
                  d="M84 36 Q79 26 85 18 Q90 12 85 6"
                  fill="none"
                  stroke="#C9962E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M110 34 Q105 24 111 16 Q116 10 111 4"
                  fill="none"
                  stroke="#C9962E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M136 36 Q131 26 137 18 Q142 12 137 6"
                  fill="none"
                  stroke="#C9962E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>

              {/* Dung dịch bên trong cốc */}
              <g clipPath="url(#beaker-interior-clip)">
                <rect
                  x="50"
                  y="92"
                  width="120"
                  height="90"
                  fill={current.liquidMainColor}
                  className="transition-[fill] duration-700 ease-in-out"
                />
                {/* Vùng đáy đậm nhẹ tạo chiều sâu */}
                <rect
                  x="50"
                  y="148"
                  width="120"
                  height="34"
                  opacity="0.55"
                  fill={current.liquidBottomColor}
                  className="transition-[fill] duration-700 ease-in-out"
                />
                {/* Bề mặt khum của dung dịch */}
                <ellipse
                  cx="110"
                  cy="92"
                  rx="56"
                  ry="8"
                  fill={current.liquidTopColor}
                  className="transition-[fill] duration-700 ease-in-out"
                />

                {/* Hạt mờ tinh bột khi dung dịch chưa có màu xanh tím đậm */}
                <g
                  className={`transition-opacity duration-700 ${
                    stage === 'initial' || stage === 'heated' ? 'opacity-65' : 'opacity-15'
                  }`}
                >
                  <circle cx="80" cy="126" r="3" fill="#FFFFFF" />
                  <circle cx="132" cy="140" r="3.5" fill="#FFFFFF" />
                  <circle cx="102" cy="156" r="2.5" fill="#FFFFFF" />
                  <circle cx="144" cy="118" r="2.5" fill="#FFFFFF" />
                  <circle cx="75" cy="152" r="2" fill="#FFFFFF" />
                </g>

                {/* Bọt khí nhỏ khi đun nóng */}
                <g
                  className={`transition-opacity duration-500 ${
                    stage === 'heated' ? 'opacity-90' : 'opacity-0'
                  }`}
                >
                  <circle cx="92" cy="162" r="2.5" fill="#FFFFFF" />
                  <circle cx="115" cy="150" r="3" fill="#FFFFFF" />
                  <circle cx="126" cy="165" r="2" fill="#FFFFFF" />
                  <circle cx="104" cy="128" r="2.2" fill="#FFFFFF" />
                </g>
              </g>

              {/* Thân cốc thủy tinh */}
              <path
                d="M46 42 L54 48 L54 164 Q54 176 66 176 L154 176 Q166 176 166 164 L166 48 L173 42"
                fill="none"
                stroke="#0B3D3A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <ellipse
                cx="110"
                cy="45"
                rx="60"
                ry="6"
                fill="none"
                stroke="#0B3D3A"
                strokeWidth="2.2"
                opacity="0.45"
              />

              {/* Vạch chia dung tích */}
              <g stroke="#0B3D3A" strokeWidth="1.5" opacity="0.55">
                <line x1="60" y1="85" x2="72" y2="85" />
                <line x1="60" y1="115" x2="76" y2="115" />
                <line x1="60" y1="145" x2="72" y2="145" />
              </g>
              <g fill="#4A5B60" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">
                <text x="79" y="118">
                  100 ml
                </text>
                <text x="79" y="148">
                  50 ml
                </text>
              </g>

              {/* Vệt sáng phản chiếu thủy tinh */}
              <line
                x1="154"
                y1="58"
                x2="154"
                y2="162"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.45"
              />

              {/* Đế lưới & ngọn lửa gia nhiệt khi ở trạng thái Đun nóng */}
              <rect
                x="44"
                y="182"
                width="132"
                height="5"
                rx="2.5"
                fill="#0B3D3A"
                opacity="0.75"
              />
              <g
                className={`transition-all duration-500 ${
                  stage === 'heated' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <path
                  d="M110 189 C121 199 124 214 110 222 C96 214 99 199 110 189 Z"
                  fill="#D97706"
                />
                <path
                  d="M110 196 C116 203 117 213 110 218 C103 213 104 203 110 196 Z"
                  fill="#FBBF24"
                />
              </g>
            </svg>

            <div className="mt-1 flex w-full items-center justify-between gap-2 border-t border-[#E3DAC3] pt-3 text-xs md:text-[13px]">
              <span className="font-semibold text-[#4A5B60]">Màu quan sát:</span>
              <span className="font-bold text-[#0B3D3A]">{current.colorLabel}</span>
            </div>
          </div>
        </div>

        {/* Cột phải: Bảng điều khiển & Giải thích khoa học */}
        <div className="flex flex-col space-y-4 lg:col-span-7">
          <div className="rounded-[12px] border border-[#E3DAC3] bg-white p-4 sm:p-5">
            <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#8A6414] uppercase">
              Trạng thái hiện tại · Bước {current.stepNumber}
            </p>
            <h3 className="mt-1 text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
              {current.statusTitle}
            </h3>
            <p className="mt-2.5 text-left text-[15px] leading-relaxed text-[#4A5B60] md:text-justify md:text-base">
              {current.explanation}
            </p>
          </div>

          {/* Nút điều khiển tương tác */}
          <div className="space-y-2.5">
            <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#0B3D3A] uppercase">
              Thao tác thí nghiệm
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setStage('iodine')}
                disabled={!canAddIodine}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                  canAddIodine
                    ? 'cursor-pointer bg-[#0B3D3A] text-[#FBF8F1] shadow-sm hover:bg-[#137A6F] active:scale-[0.98]'
                    : 'cursor-not-allowed border border-[#E3DAC3] bg-[#F3EDDD]/70 text-[#8B8E8F]'
                }`}
              >
                <Droplets className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span>Thêm iodine (25°C)</span>
              </button>

              <button
                type="button"
                onClick={() => setStage('heated')}
                disabled={!canHeat}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A] ${
                  canHeat
                    ? 'cursor-pointer bg-[#C9962E] text-[#0B3D3A] shadow-sm hover:bg-[#d8a53d] active:scale-[0.98]'
                    : 'cursor-not-allowed border border-[#E3DAC3] bg-[#F3EDDD]/70 text-[#8B8E8F]'
                }`}
              >
                <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Đun nóng</span>
              </button>

              <button
                type="button"
                onClick={() => setStage('cooled')}
                disabled={!canCool}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                  canCool
                    ? 'cursor-pointer bg-[#0B3D3A] text-[#FBF8F1] shadow-sm hover:bg-[#137A6F] active:scale-[0.98]'
                    : 'cursor-not-allowed border border-[#E3DAC3] bg-[#F3EDDD]/70 text-[#8B8E8F]'
                }`}
              >
                <Snowflake className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span>Để nguội</span>
              </button>

              <button
                type="button"
                onClick={() => setStage('initial')}
                disabled={!canReset}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A] ${
                  canReset
                    ? 'cursor-pointer border-[#CBBF9F] bg-white text-[#0B3D3A] hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]'
                    : 'cursor-not-allowed border-[#E3DAC3] bg-white/50 text-[#A99C7A]'
                }`}
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Làm lại</span>
              </button>
            </div>
          </div>

          {/* Dòng chú thích bắt buộc */}
          <p className="flex items-start gap-2 rounded-[10px] border border-dashed border-[#CBBF9F] bg-white/80 px-3.5 py-2.5 text-left text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
            <span>
              Lưu ý: Đây là mô phỏng định tính minh họa hiện tượng hóa học trên website.
            </span>
          </p>
        </div>
      </div>
    </RevealSection>
  );
}
