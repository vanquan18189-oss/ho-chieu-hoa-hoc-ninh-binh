import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Droplets,
  Gauge,
  Info,
  Leaf,
  RotateCcw,
  Sun,
} from 'lucide-react';

type FactorLevel = 1 | 2 | 3;

interface LevelOption {
  value: FactorLevel;
  label: string;
}

const LIGHT_OPTIONS: LevelOption[] = [
  { value: 1, label: 'Thấp' },
  { value: 2, label: 'Trung bình' },
  { value: 3, label: 'Cao' },
];

const WATER_OPTIONS: LevelOption[] = [
  { value: 1, label: 'Thiếu' },
  { value: 2, label: 'Vừa đủ' },
  { value: 3, label: 'Dồi dào' },
];

const CO2_OPTIONS: LevelOption[] = [
  { value: 1, label: 'Thấp' },
  { value: 2, label: 'Trung bình' },
  { value: 3, label: 'Cao' },
];

export function PhotosynthesisLab() {
  const [lightLevel, setLightLevel] = useState<FactorLevel>(2);
  const [waterLevel, setWaterLevel] = useState<FactorLevel>(2);
  const [co2Level, setCo2Level] = useState<FactorLevel>(2);

  const minLevel = Math.min(lightLevel, waterLevel, co2Level) as FactorLevel;

  const limitingFactors: string[] = [];
  if (lightLevel === minLevel && minLevel < 3) {
    limitingFactors.push(
      lightLevel === 1 ? 'Ánh sáng thấp' : 'Ánh sáng trung bình',
    );
  }
  if (waterLevel === minLevel && minLevel < 3) {
    limitingFactors.push(
      waterLevel === 1 ? 'Nước (H₂O) thiếu' : 'Nước (H₂O) vừa đủ',
    );
  }
  if (co2Level === minLevel && minLevel < 3) {
    limitingFactors.push(
      co2Level === 1 ? 'Nồng độ CO₂ thấp' : 'Nồng độ CO₂ trung bình',
    );
  }

  const statusMeta =
    minLevel === 1
      ? {
          badge: 'Thấp / Bị hạn chế',
          outputLabel: 'Thấp (bị giới hạn)',
          leafFill: '#8B9A5B',
          veinStroke: '#596832',
          containerClass: 'border-[#C2553A]/45 bg-[#FDF1EE]',
          badgeClass: 'bg-[#FBE9E3] text-[#9C3520] border-[#C2553A]/40',
          barActiveClass: 'bg-[#C2553A]',
          explanation: `Quá trình quang hợp đang bị giới hạn ở mức thấp theo yếu tố hạn chế (${limitingFactors.join(', ')}). Dù các yếu tố khác cao hơn, cây vẫn chưa thể tổng hợp mạnh C₆H₁₂O₆ và giải phóng nhiều O₂.`,
        }
      : minLevel === 2
        ? {
            badge: 'Trung bình',
            outputLabel: 'Trung bình',
            leafFill: '#2E7D5B',
            veinStroke: '#1B543C',
            containerClass: 'border-[#C9962E]/60 bg-[#FDF5E4]/85',
            badgeClass: 'bg-[#F6EBCB] text-[#8A6414] border-[#C9962E]/50',
            barActiveClass: 'bg-[#C9962E]',
            explanation:
              lightLevel === 2 && waterLevel === 2 && co2Level === 2
                ? 'Cả ba yếu tố ánh sáng, nước (H₂O) và CO₂ đang ở mức cân bằng trung bình. Lá tạo carbohydrate (C₆H₁₂O₆) và giải phóng O₂ ở mức vừa phải.'
                : `Quang hợp đạt mức trung bình và hiện bị giới hạn bởi yếu tố ở ngưỡng trung bình (${limitingFactors.join(', ')}).`,
          }
        : {
            badge: 'Tốt / Thuận lợi',
            outputLabel: 'Cao (thuận lợi)',
            leafFill: '#1B7A4E',
            veinStroke: '#0B3D3A',
            containerClass: 'border-[#2E8B57]/55 bg-[#EEF9F2]',
            badgeClass: 'bg-[#E4F4EA] text-[#1E6B43] border-[#2E8B57]/40',
            barActiveClass: 'bg-[#2E8B57]',
            explanation:
              'Cả ánh sáng, lượng nước (H₂O) và nồng độ CO₂ đều dồi dào. Chlorophyll hấp thụ ánh sáng hiệu quả, thúc đẩy tổng hợp C₆H₁₂O₆ và giải phóng O₂ ở mức cao.',
          };

  const handleReset = () => {
    setLightLevel(2);
    setWaterLevel(2);
    setCo2Level(2);
  };

  const isDefault = lightLevel === 2 && waterLevel === 2 && co2Level === 2;

  return (
    <div className="mt-5 space-y-4 rounded-[14px] border border-[#E3DAC3] bg-white p-4 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-5">
      {/* Header + nút đặt lại */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DAC3] pb-3.5">
        <div>
          <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#137A6F] uppercase">
            Mô hình tương tác định tính
          </p>
          <h4 className="mt-0.5 text-left font-sans text-base md:text-lg font-bold text-[#0B3D3A]">
            Điều chỉnh các yếu tố ảnh hưởng đến quang hợp
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={isDefault}
          className={`inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A] ${
            !isDefault
              ? 'cursor-pointer border-[#CBBF9F] bg-[#FBF8F1] text-[#0B3D3A] hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]'
              : 'cursor-not-allowed border-[#E3DAC3] bg-[#FBF8F1]/60 text-[#A99C7A]'
          }`}
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Đặt lại mặc định</span>
        </button>
      </div>

      {/* Bố cục 2 vùng: Bảng điều khiển (trái) + Sơ đồ lá & đáp ứng định tính (phải) */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Vùng 1: 3 bộ điều chỉnh yếu tố đầu vào */}
        <div className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-4 lg:col-span-5">
          <div className="space-y-4">
            {/* Mức ánh sáng */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold text-[#0B3D3A] uppercase">
                  <Sun className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                  <span>Mức ánh sáng</span>
                </span>
                <span className="text-xs font-semibold text-[#8A6414]">
                  {LIGHT_OPTIONS.find((o) => o.value === lightLevel)?.label}
                </span>
              </div>
              <div
                role="group"
                aria-label="Chọn mức ánh sáng"
                className="mt-2 grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#E3DAC3] bg-white p-1"
              >
                {LIGHT_OPTIONS.map((opt) => {
                  const active = lightLevel === opt.value;
                  return (
                    <button
                      key={`light-${opt.value}`}
                      type="button"
                      onClick={() => setLightLevel(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[40px] cursor-pointer rounded-[8px] px-2 py-1.5 text-xs md:text-[13px] font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                        active
                          ? 'bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                          : 'text-[#4A5B60] hover:bg-[#F3EDDD] hover:text-[#0B3D3A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lượng nước (H2O) */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold text-[#0B3D3A] uppercase">
                  <Droplets className="h-4 w-4 shrink-0 text-[#137A6F]" aria-hidden="true" />
                  <span>Lượng nước (H₂O)</span>
                </span>
                <span className="text-xs font-semibold text-[#137A6F]">
                  {WATER_OPTIONS.find((o) => o.value === waterLevel)?.label}
                </span>
              </div>
              <div
                role="group"
                aria-label="Chọn lượng nước H2O"
                className="mt-2 grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#E3DAC3] bg-white p-1"
              >
                {WATER_OPTIONS.map((opt) => {
                  const active = waterLevel === opt.value;
                  return (
                    <button
                      key={`water-${opt.value}`}
                      type="button"
                      onClick={() => setWaterLevel(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[40px] cursor-pointer rounded-[8px] px-2 py-1.5 text-xs md:text-[13px] font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                        active
                          ? 'bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                          : 'text-[#4A5B60] hover:bg-[#F3EDDD] hover:text-[#0B3D3A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nồng độ CO2 */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold text-[#0B3D3A] uppercase">
                  <Cloud className="h-4 w-4 shrink-0 text-[#4A5B60]" aria-hidden="true" />
                  <span>Nồng độ CO₂</span>
                </span>
                <span className="text-xs font-semibold text-[#0B3D3A]">
                  {CO2_OPTIONS.find((o) => o.value === co2Level)?.label}
                </span>
              </div>
              <div
                role="group"
                aria-label="Chọn nồng độ CO2"
                className="mt-2 grid grid-cols-3 gap-1.5 rounded-[10px] border border-[#E3DAC3] bg-white p-1"
              >
                {CO2_OPTIONS.map((opt) => {
                  const active = co2Level === opt.value;
                  return (
                    <button
                      key={`co2-${opt.value}`}
                      type="button"
                      onClick={() => setCo2Level(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[40px] cursor-pointer rounded-[8px] px-2 py-1.5 text-xs md:text-[13px] font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                        active
                          ? 'bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                          : 'text-[#4A5B60] hover:bg-[#F3EDDD] hover:text-[#0B3D3A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="rounded-[10px] border border-[#E3DAC3] bg-white px-3 py-2.5 text-left text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
            Gợi ý: Thử giảm chỉ 1 yếu tố xuống mức thấp/thiếu để quan sát quy luật{' '}
            <strong className="text-[#0B3D3A]">yếu tố hạn chế</strong>.
          </p>
        </div>

        {/* Vùng 2: Sơ đồ nhà máy hóa học trong chiếc lá & kết quả định tính */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          {/* Sơ đồ SVG lá cây quang hợp */}
          <div className="rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-3.5 sm:p-4">
            <svg
              viewBox="0 0 460 225"
              role="img"
              aria-label={`Sơ đồ mô phỏng quang hợp định tính ở mức ${statusMeta.badge}`}
              className="h-auto w-full"
            >
              {/* Tia sáng mặt trời (góc trên trái) */}
              <g>
                <circle
                  cx="42"
                  cy="38"
                  r={lightLevel === 1 ? 13 : lightLevel === 2 ? 16 : 20}
                  fill="#C9962E"
                  opacity={lightLevel === 1 ? 0.55 : lightLevel === 2 ? 0.85 : 1}
                  className="transition-all duration-300"
                />
                <line
                  x1="64"
                  y1="48"
                  x2="142"
                  y2="82"
                  stroke="#C9962E"
                  strokeWidth={lightLevel === 1 ? 1.6 : lightLevel === 2 ? 2.4 : 3.4}
                  strokeDasharray="5 4"
                  opacity={lightLevel === 1 ? 0.5 : 0.95}
                />
                {lightLevel >= 2 && (
                  <line
                    x1="54"
                    y1="62"
                    x2="132"
                    y2="98"
                    stroke="#C9962E"
                    strokeWidth={lightLevel === 3 ? 2.8 : 2}
                    strokeDasharray="5 4"
                  />
                )}
                {lightLevel === 3 && (
                  <line
                    x1="72"
                    y1="34"
                    x2="155"
                    y2="68"
                    stroke="#C9962E"
                    strokeWidth="2.6"
                    strokeDasharray="5 4"
                  />
                )}
                <text
                  x="16"
                  y="78"
                  fill="#8A6414"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  Ánh sáng
                </text>
              </g>

              {/* Dòng nước H2O vào cuống lá (dưới trái) */}
              <g>
                <path
                  d="M28 168 Q75 166 122 142"
                  fill="none"
                  stroke="#137A6F"
                  strokeWidth={waterLevel === 1 ? 1.5 : waterLevel === 2 ? 2.5 : 4}
                  opacity={waterLevel === 1 ? 0.5 : 0.95}
                />
                <circle cx="52" cy="162" r={waterLevel === 1 ? 3 : 4} fill="#137A6F" />
                {waterLevel >= 2 && <circle cx="80" cy="156" r="4" fill="#137A6F" />}
                {waterLevel === 3 && <circle cx="104" cy="147" r="4.5" fill="#137A6F" />}
                <text
                  x="18"
                  y="190"
                  fill="#0B3D3A"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  H₂O (Nước)
                </text>
              </g>

              {/* Phân tử CO2 đi vào lá (giữa trái) */}
              <g>
                <line
                  x1="34"
                  y1="115"
                  x2="122"
                  y2="115"
                  stroke="#4A5B60"
                  strokeWidth={co2Level === 1 ? 1.5 : co2Level === 2 ? 2.2 : 3.2}
                  opacity={co2Level === 1 ? 0.55 : 0.95}
                />
                <polygon
                  points="122,115 113,110 113,120"
                  fill="#4A5B60"
                  opacity={co2Level === 1 ? 0.55 : 0.95}
                />
                <circle cx="55" cy="105" r="3.5" fill="#4A5B60" />
                {co2Level >= 2 && <circle cx="78" cy="124" r="3.5" fill="#4A5B60" />}
                {co2Level === 3 && <circle cx="96" cy="104" r="4" fill="#4A5B60" />}
                <text
                  x="18"
                  y="134"
                  fill="#17262B"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  CO₂
                </text>
              </g>

              {/* Chiếc lá xanh – Nhà máy chlorophyll */}
              <g>
                <path
                  d="M122 142 Q158 52 292 66 Q304 148 214 176 Q154 186 122 142 Z"
                  fill={statusMeta.leafFill}
                  stroke="#0B3D3A"
                  strokeWidth="2.4"
                  className="transition-[fill] duration-300"
                />
                {/* Gân lá chính & phụ */}
                <path
                  d="M124 141 Q202 118 282 72"
                  fill="none"
                  stroke={statusMeta.veinStroke}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M168 128 L188 94 M198 118 L224 85 M228 106 L252 80 M176 128 L206 154 M208 117 L238 140"
                  fill="none"
                  stroke={statusMeta.veinStroke}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <rect
                  x="154"
                  y="108"
                  width="112"
                  height="26"
                  rx="8"
                  fill="#0B3D3A"
                  opacity="0.88"
                />
                <text
                  x="210"
                  y="125"
                  textAnchor="middle"
                  fill="#FBF8F1"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  Chlorophyll (Lá)
                </text>
              </g>

              {/* Sản phẩm 1: C6H12O6 (Carbohydrate) */}
              <g>
                <line
                  x1="286"
                  y1="138"
                  x2="342"
                  y2="152"
                  stroke="#C9962E"
                  strokeWidth={minLevel === 1 ? 1.6 : minLevel === 2 ? 2.4 : 3.4}
                />
                <polygon points="344,153 334,146 336,156" fill="#C9962E" />
                <rect
                  x="348"
                  y="134"
                  width="98"
                  height="48"
                  rx="10"
                  fill="#FFF9EB"
                  stroke="#C9962E"
                  strokeWidth="1.8"
                />
                <text
                  x="397"
                  y="154"
                  textAnchor="middle"
                  fill="#0B3D3A"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  C₆H₁₂O₆
                </text>
                <text
                  x="397"
                  y="171"
                  textAnchor="middle"
                  fill="#8A6414"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {minLevel === 1
                    ? 'Tạo ít'
                    : minLevel === 2
                      ? 'Tạo trung bình'
                      : 'Tạo nhiều'}
                </text>
              </g>

              {/* Sản phẩm 2: O2 giải phóng */}
              <g>
                <line
                  x1="294"
                  y1="86"
                  x2="342"
                  y2="68"
                  stroke="#137A6F"
                  strokeWidth={minLevel === 1 ? 1.6 : minLevel === 2 ? 2.4 : 3.4}
                />
                <polygon points="344,67 334,65 337,74" fill="#137A6F" />
                <rect
                  x="348"
                  y="36"
                  width="98"
                  height="48"
                  rx="10"
                  fill="#EEF9F6"
                  stroke="#137A6F"
                  strokeWidth="1.8"
                />
                <text
                  x="397"
                  y="56"
                  textAnchor="middle"
                  fill="#0B3D3A"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  O₂ giải phóng
                </text>
                <text
                  x="397"
                  y="73"
                  textAnchor="middle"
                  fill="#137A6F"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {minLevel === 1
                    ? 'Giải phóng ít'
                    : minLevel === 2
                      ? 'Mức trung bình'
                      : 'Giải phóng mạnh'}
                </text>
              </g>
            </svg>
          </div>

          {/* Bảng đáp ứng định tính + 2 thanh chỉ báo sản phẩm */}
          <div className={`rounded-[12px] border p-4 transition-colors duration-300 ${statusMeta.containerClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {minLevel === 1 ? (
                  <AlertTriangle className="h-5 w-5 shrink-0 text-[#C2553A]" aria-hidden="true" />
                ) : minLevel === 2 ? (
                  <Gauge className="h-5 w-5 shrink-0 text-[#8A6414]" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E8B57]" aria-hidden="true" />
                )}
                <span className="text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                  Mức đáp ứng quang hợp
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-[8px] border px-2.5 py-1 text-xs md:text-[13px] font-bold ${statusMeta.badgeClass}`}
              >
                <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{statusMeta.badge}</span>
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-[10px] border border-[#E3DAC3] bg-white p-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0B3D3A]">
                  <span>Tạo carbohydrate (C₆H₁₂O₆)</span>
                  <span className="text-[#8A6414]">{statusMeta.outputLabel}</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
                  {[1, 2, 3].map((step) => (
                    <span
                      key={`carb-bar-${step}`}
                      className={`h-2.5 rounded-full transition-colors duration-300 ${
                        step <= minLevel ? statusMeta.barActiveClass : 'bg-[#E3DAC3]/70'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-[#E3DAC3] bg-white p-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0B3D3A]">
                  <span>Giải phóng oxygen (O₂)</span>
                  <span className="text-[#137A6F]">{statusMeta.outputLabel}</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
                  {[1, 2, 3].map((step) => (
                    <span
                      key={`o2-bar-${step}`}
                      className={`h-2.5 rounded-full transition-colors duration-300 ${
                        step <= minLevel ? statusMeta.barActiveClass : 'bg-[#E3DAC3]/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3 text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify md:text-[15px]">
              {statusMeta.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* Ghi chú định tính bắt buộc */}
      <p className="flex items-start gap-2 rounded-[10px] border border-dashed border-[#CBBF9F] bg-[#FBF8F1] px-3.5 py-2.5 text-left text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
        <span>
          Mô hình định tính minh họa ảnh hưởng của ánh sáng, nước và CO₂ đến quang hợp; không dùng để dự đoán tốc độ thực tế.
        </span>
      </p>
    </div>
  );
}
