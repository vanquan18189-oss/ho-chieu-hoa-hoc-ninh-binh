import { useEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  Droplets,
  Flame,
  Info,
  Layers,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Shapes,
  Sparkles,
  Table2,
  Thermometer,
} from 'lucide-react';

type OxideKey = 'CoO' | 'Fe2O3' | 'CuO';

interface OxideGlazeOption {
  key: OxideKey;
  formula: string;
  name: string;
  colorName: string;
  description: string;
  swatchBgClass: string;
  ringClass: string;
  svgBaseFill: string;
  svgRimFill: string;
  svgAccentFill: string;
}

const OXIDE_GLAZES: OxideGlazeOption[] = [
  {
    key: 'CoO',
    formula: 'CoO',
    name: 'Cobalt(II) oxide',
    colorName: 'Men xanh lam / coban',
    description:
      'Tạo sắc xanh lam (coban) sâu và bền màu ở nhiệt độ nung cao, đặc trưng cho họa tiết hoa văn gốm men trắng Bồ Bát.',
    swatchBgClass: 'bg-[#1D4ED8]',
    ringClass: 'ring-[#1D4ED8]/35',
    svgBaseFill: '#1E3A8A',
    svgRimFill: '#3B82F6',
    svgAccentFill: '#BFDBFE',
  },
  {
    key: 'Fe2O3',
    formula: 'Fe₂O₃',
    name: 'Iron(III) oxide',
    colorName: 'Men nâu đỏ / vàng đất',
    description:
      'Tạo gam màu nâu đỏ, nâu gụ hoặc vàng đất ấm áp tùy nồng độ oxit sắt và môi trường khí quyển trong lò nung.',
    swatchBgClass: 'bg-[#9A3412]',
    ringClass: 'ring-[#9A3412]/35',
    svgBaseFill: '#7C2D12',
    svgRimFill: '#C2410C',
    svgAccentFill: '#FDBA74',
  },
  {
    key: 'CuO',
    formula: 'CuO',
    name: 'Copper(II) oxide',
    colorName: 'Men xanh ngọc',
    description:
      'Tạo sắc xanh ngọc lục bảo hoặc xanh đồng thanh nhã khi phối trộn vào nền men silicate và nung chảy thủy tinh hóa.',
    swatchBgClass: 'bg-[#0F766E]',
    ringClass: 'ring-[#0F766E]/35',
    svgBaseFill: '#115E59',
    svgRimFill: '#14B8A6',
    svgAccentFill: '#99F6E4',
  },
];

const RAW_MATERIALS = [
  {
    material: 'Cao lanh',
    formula: 'Al₂Si₂O₅(OH)₄',
    role: 'Tạo hình, cung cấp aluminosilicate',
  },
  {
    material: 'Thạch anh',
    formula: 'SiO₂',
    role: 'Tạo cấu trúc, kiểm soát độ co',
  },
  {
    material: 'Trường thạch',
    formula: 'KAlSi₃O₈, NaAlSi₃O₈',
    role: 'Trợ chảy',
  },
  {
    material: 'Nước',
    formula: 'H₂O',
    role: 'Tạo độ dẻo',
  },
  {
    material: 'Oxide kim loại',
    formula: 'Fe₂O₃, CoO, CuO…',
    role: 'Tạo màu',
  },
];

interface CeramicStep {
  step: number;
  title: string;
  description: string;
  badgeText: string;
  badgeType: 'physical' | 'chemical' | 'neutral';
  tempLabel: string;
  tempBarWidthClass: string;
  tempBarColorClass: string;
  detailNote: string;
}

const CERAMIC_STEPS: CeramicStep[] = [
  {
    step: 1,
    title: '1. Chuẩn bị',
    description: 'Nghiền, phối trộn nguyên liệu và nước.',
    badgeText: 'Chuẩn bị phối liệu',
    badgeType: 'neutral',
    tempLabel: 'Nhiệt độ phòng (~25–30 °C)',
    tempBarWidthClass: 'w-1/6',
    tempBarColorClass: 'bg-[#137A6F]',
    detailNote:
      'Làm sạch, nghiền mịn cao lanh, thạch anh, trường thạch rồi nhào trộn với nước để tạo khối đất đồng nhất.',
  },
  {
    step: 2,
    title: '2. Tạo hình',
    description: 'Bàn xoay hoặc khuôn; chủ yếu biến đổi vật lý.',
    badgeText: 'Biến đổi vật lí',
    badgeType: 'physical',
    tempLabel: 'Nhiệt độ phòng (~25–30 °C)',
    tempBarWidthClass: 'w-2/6',
    tempBarColorClass: 'bg-[#0284C7]',
    detailNote:
      'Khai thác tính dẻo của đất sét ẩm để tạo dáng bình, choé mà chưa làm thay đổi bản chất hóa học của khoáng vật.',
  },
  {
    step: 3,
    title: '3. Sấy',
    description: 'Nước bay hơi, sản phẩm co lại.',
    badgeText: 'Biến đổi vật lí',
    badgeType: 'physical',
    tempLabel: 'Sấy ấm (~60–110 °C)',
    tempBarWidthClass: 'w-3/6',
    tempBarColorClass: 'bg-[#C9962E]',
    detailNote:
      'Ẩm tự do bay hơi từ từ giúp phôi gốm cứng dần và co ngót đều, hạn chế nứt vỡ trước khi đưa vào lò nung.',
  },
  {
    step: 4,
    title: '4. Tráng men',
    description: 'Phủ men và chất tạo màu.',
    badgeText: 'Phủ lớp men & oxit màu',
    badgeType: 'neutral',
    tempLabel: 'Nhiệt độ phòng (~25–30 °C)',
    tempBarWidthClass: 'w-4/6',
    tempBarColorClass: 'bg-[#137A6F]',
    detailNote:
      'Phủ huyền phù men silicate và vẽ họa tiết bằng các oxide kim loại như CoO, Fe₂O₃, CuO lên bề mặt phôi gốm.',
  },
  {
    step: 5,
    title: '5. Nung',
    description: 'Biến đổi khoáng vật, kết khối, hình thành pha mới.',
    badgeText: 'Biến đổi hóa học (Nhiệt độ cao)',
    badgeType: 'chemical',
    tempLabel: 'Nhiệt độ cao (lò nung > 1000 °C)',
    tempBarWidthClass: 'w-full',
    tempBarColorClass: 'bg-[#C2553A]',
    detailNote:
      'Ở nhiệt độ cao, nước kết tinh tách ra, khoáng vật biến đổi, chất trợ chảy nóng chảy giúp kết khối và thủy tinh hóa lớp men bền chắc.',
  },
  {
    step: 6,
    title: '6. Hoàn thiện',
    description: 'Làm nguội có kiểm soát, kiểm tra chất lượng.',
    badgeText: 'Ổn định pha & kiểm định',
    badgeType: 'neutral',
    tempLabel: 'Làm nguội dần về nhiệt độ phòng',
    tempBarWidthClass: 'w-2/6',
    tempBarColorClass: 'bg-[#2E8B57]',
    detailNote:
      'Giảm nhiệt từ từ để tránh sốc nhiệt gây rạn nứt men, sau đó kiểm tra âm thanh gõ, độ bóng men và hình dáng sản phẩm.',
  },
];

export function CeramicSection2() {
  const [selectedOxide, setSelectedOxide] = useState<OxideKey>('CoO');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const clearPlayTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      clearPlayTimer();
      return;
    }

    timerRef.current = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= CERAMIC_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearPlayTimer();
  }, [isPlaying]);

  const activeGlaze =
    OXIDE_GLAZES.find((item) => item.key === selectedOxide) ?? OXIDE_GLAZES[0];
  const currentStep = CERAMIC_STEPS[activeStepIndex];

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStepIndex >= CERAMIC_STEPS.length - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    setActiveStepIndex((prev) => (prev + 1) % CERAMIC_STEPS.length);
  };

  const handleResetStepper = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
  };

  return (
    <div className="mt-6 space-y-6">
      {/* 2.1. Thành phần nguyên liệu & Phối màu men oxit tương tác */}
      <article className="rounded-[16px] border border-[#E3DAC3] bg-[#FBF8F1]/85 p-5 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E3DAC3] pb-3.5 text-left">
          <span className="inline-flex items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tabular-nums text-[#C9962E]">
            2.1
          </span>
          <h3 className="text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
            Thành phần nguyên liệu &amp; Phối màu men oxit tương tác
          </h3>
        </div>

        {/* Bảng 3 cột nguyên liệu chuẩn */}
        <div className="mt-4">
          <p className="mb-2 flex items-center gap-2 text-left text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            <Table2 className="h-4 w-4 text-[#137A6F]" aria-hidden="true" />
            <span>Bảng nguyên liệu gốm thông dụng</span>
          </p>
          <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-white shadow-[0_4px_14px_rgba(11,61,58,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm md:text-[15px]">
                <thead className="bg-[#0B3D3A] text-xs md:text-[13px] font-semibold tracking-wider text-[#FBF8F1] uppercase">
                  <tr>
                    <th scope="col" className="border-b border-[#0B3D3A] px-4 py-3">
                      Nguyên liệu
                    </th>
                    <th scope="col" className="border-b border-[#0B3D3A] px-4 py-3">
                      Thành phần
                    </th>
                    <th scope="col" className="border-b border-[#0B3D3A] px-4 py-3">
                      Vai trò
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] bg-white">
                  {RAW_MATERIALS.map((row) => (
                    <tr
                      key={row.material}
                      className="align-top transition-colors duration-200 even:bg-[#FBF8F1]/60 hover:bg-[#DCEFEA]/40"
                    >
                      <td className="px-4 py-3 font-semibold text-[#0B3D3A]">
                        {row.material}
                      </td>
                      <td className="px-4 py-3 font-mono text-[13.5px] md:text-[14px] font-semibold text-[#8A6414]">
                        {row.formula}
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-[#17262B]">
                        {row.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Thanh thử màu men tương tác */}
        <div className="mt-5 rounded-[14px] border border-[#E3DAC3] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DAC3] pb-3">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
              <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                Thử sắc màu men oxit kim loại minh họa
              </p>
            </div>

            <div
              role="group"
              aria-label="Chọn oxide kim loại tạo màu men"
              className="flex flex-wrap items-center gap-2"
            >
              {OXIDE_GLAZES.map((glaze) => {
                const isSelected = glaze.key === selectedOxide;
                return (
                  <button
                    key={glaze.key}
                    type="button"
                    onClick={() => setSelectedOxide(glaze.key)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[10px] border px-3.5 py-1.5 text-xs md:text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                      isSelected
                        ? 'border-[#0B3D3A] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                        : 'border-[#E3DAC3] bg-[#FBF8F1] text-[#0B3D3A] hover:border-[#C9962E] hover:bg-[#F3EDDD]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 rounded-full border border-white/80 ${glaze.swatchBgClass}`}
                    />
                    <span className="font-mono">{glaze.formula}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
            {/* Mẫu đĩa / bình men gốm minh họa */}
            <div className="flex items-center justify-center rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-3 sm:col-span-4">
              <svg
                viewBox="0 0 180 120"
                role="img"
                aria-label={`Mẫu men ${activeGlaze.colorName} từ ${activeGlaze.formula}`}
                className="h-auto w-full max-w-[160px]"
              >
                {/* Đế đổ bóng nhẹ */}
                <ellipse cx="90" cy="106" rx="46" ry="7" fill="#E3DAC3" opacity="0.7" />
                {/* Thân bình men gốm */}
                <path
                  d="M66 20 L114 20 L108 34 Q138 56 128 84 Q118 103 90 104 Q62 103 52 84 Q42 56 72 34 Z"
                  fill="#FBF8F1"
                  stroke="#0B3D3A"
                  strokeWidth="2"
                />
                {/* Miệng bình phủ viền men */}
                <ellipse
                  cx="90"
                  cy="20"
                  rx="24"
                  ry="4.5"
                  fill={activeGlaze.svgRimFill}
                  stroke="#0B3D3A"
                  strokeWidth="1.6"
                  className="transition-[fill] duration-300"
                />
                {/* Lớp hoa văn men oxit đặc trưng trên thân bình */}
                <path
                  d="M57 62 Q90 48 123 62 Q125 84 90 96 Q55 84 57 62 Z"
                  fill={activeGlaze.svgBaseFill}
                  opacity="0.92"
                  className="transition-[fill] duration-300"
                />
                {/* Họa tiết hoa sen/cành lá tinh xảo trên men */}
                <circle
                  cx="90"
                  cy="73"
                  r="10"
                  fill={activeGlaze.svgAccentFill}
                  opacity="0.9"
                  className="transition-[fill] duration-300"
                />
                <path
                  d="M72 74 Q80 63 88 73 Q80 82 72 74 Z M108 74 Q100 63 92 73 Q100 82 108 74 Z"
                  fill={activeGlaze.svgRimFill}
                  opacity="0.95"
                  className="transition-[fill] duration-300"
                />
                {/* Ánh bóng men thủy tinh */}
                <path
                  d="M64 46 Q58 64 62 82"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </svg>
            </div>

            {/* Mô tả mẫu men đang chọn */}
            <div className="space-y-1.5 text-left sm:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[8px] bg-[#F3EDDD] px-2.5 py-0.5 font-mono text-xs md:text-[13px] font-bold text-[#0B3D3A]">
                  {activeGlaze.formula}
                </span>
                <span className="text-xs font-semibold text-[#4A5B60]">
                  ({activeGlaze.name})
                </span>
              </div>

              <h4 className="font-display text-lg font-bold text-[#0B3D3A]">
                {activeGlaze.colorName}
              </h4>

              <p className="text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
                {activeGlaze.description}
              </p>
            </div>
          </div>
        </div>

        {/* Lưu ý khoa học bắt buộc */}
        <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#E3DAC3] bg-white p-3.5 text-left">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#137A6F]" aria-hidden="true" />
          <p className="text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
            Đây là nguyên liệu gốm thông dụng, không phải công thức phối liệu riêng đã kiểm chứng tại Bồ Bát.
          </p>
        </div>
      </article>

      {/* 2.2 (Trái) & 2.3 (Phải) — Bố cục 2 cột cân đối trên desktop */}
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
        {/* Thẻ trái: 2.2. Silicon dioxide – SiO2 */}
        <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E3DAC3] bg-[#FBF8F1]/85 p-5 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E3DAC3] pb-3 text-left">
              <span className="inline-flex items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tabular-nums text-[#C9962E]">
                2.2
              </span>
              <h3 className="text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
                Silicon dioxide – SiO₂
              </h3>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-[10px] border border-[#E3DAC3] bg-white px-3 py-2">
                <p className="text-[11px] font-bold tracking-wider text-[#4A5B60] uppercase">
                  Khối lượng mol
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#0B3D3A]">
                  60 g/mol
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E3DAC3] bg-white px-3 py-2">
                <p className="text-[11px] font-bold tracking-wider text-[#4A5B60] uppercase">
                  Phân loại
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#8A6414]">
                  Acidic oxide
                </p>
              </div>
            </div>

            <p className="mt-3.5 text-left text-[15px] leading-relaxed text-[#17262B] md:text-justify md:text-base">
              SiO₂ có khối lượng mol 60 g/mol, là acidic oxide, có cấu trúc mạng cộng hóa trị trong thạch anh. Không tan và không phản ứng với nước ở điều kiện thường; phản ứng với một số basic oxide hoặc kiềm mạnh ở điều kiện thích hợp.
            </p>
          </div>

          <div className="mt-4 rounded-[14px] border border-[var(--primary-600)]/30 bg-[#0B3D3A] p-4 text-[#FBF8F1]">
            <div className="space-y-3.5">
              <div>
                <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase">
                  Phản ứng với basic oxide (nhiệt độ cao)
                </p>
                <p className="mt-1 font-mono text-base md:text-lg font-semibold text-[#C9962E]">
                  SiO₂ + CaO → CaSiO₃
                </p>
              </div>
              <div className="border-t border-[#137A6F]/55 pt-3">
                <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase">
                  Phản ứng với kiềm mạnh (nhiệt độ cao)
                </p>
                <p className="mt-1 font-mono text-base md:text-lg font-semibold text-[#C9962E]">
                  SiO₂ + 2NaOH → Na₂SiO₃ + H₂O
                </p>
              </div>
            </div>

            <p className="mt-3.5 border-t border-[#137A6F]/55 pt-2.5 text-left text-xs md:text-[13px] leading-relaxed text-[#DCEFEA]">
              Các phương trình minh họa tính chất SiO₂, không đại diện toàn bộ cơ chế trong lò nung.
            </p>
          </div>
        </article>

        {/* Thẻ phải: 2.3. Cấu trúc silicate (Tứ diện SiO4) */}
        <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E3DAC3] bg-[#FBF8F1]/85 p-5 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E3DAC3] pb-3 text-left">
              <span className="inline-flex items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tabular-nums text-[#C9962E]">
                2.3
              </span>
              <h3 className="text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
                Cấu trúc silicate (Tứ diện SiO₄)
              </h3>
            </div>

            <div className="mt-3.5 rounded-[12px] border border-[#E3DAC3] bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <span className="text-xs font-bold tracking-wider text-[#137A6F] uppercase">
                  Mô hình tứ diện SiO₄
                </span>
                <span className="text-xs font-semibold text-[#8A6414]">
                  Si ở tâm · 4 O ở bốn đỉnh
                </span>
              </div>

              <svg
                viewBox="0 0 360 176"
                role="img"
                aria-label="Hình minh họa đơn vị tứ diện SiO4 với silicon ở tâm liên kết bốn oxygen ở bốn đỉnh"
                className="mx-auto h-auto w-full max-w-[300px]"
              >
                <polygon
                  points="180,22 86,138 274,138"
                  fill="#FBF8F1"
                  stroke="#CBBF9F"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <line
                  x1="180"
                  y1="22"
                  x2="196"
                  y2="104"
                  stroke="#CBBF9F"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                <line x1="180" y1="98" x2="180" y2="24" stroke="#0B3D3A" strokeWidth="2.8" />
                <line x1="180" y1="98" x2="86" y2="138" stroke="#0B3D3A" strokeWidth="2.8" />
                <line x1="180" y1="98" x2="274" y2="138" stroke="#0B3D3A" strokeWidth="2.8" />
                <line
                  x1="180"
                  y1="98"
                  x2="226"
                  y2="76"
                  stroke="#137A6F"
                  strokeWidth="2.2"
                  strokeDasharray="3 3"
                />

                <circle cx="180" cy="24" r="18" fill="#FDF5E4" stroke="#C9962E" strokeWidth="2.2" />
                <text x="180" y="30" textAnchor="middle" fill="#0B3D3A" fontSize="14" fontWeight="700" fontFamily="monospace">
                  O
                </text>

                <circle cx="86" cy="138" r="18" fill="#FDF5E4" stroke="#C9962E" strokeWidth="2.2" />
                <text x="86" y="144" textAnchor="middle" fill="#0B3D3A" fontSize="14" fontWeight="700" fontFamily="monospace">
                  O
                </text>

                <circle cx="274" cy="138" r="18" fill="#FDF5E4" stroke="#C9962E" strokeWidth="2.2" />
                <text x="274" y="144" textAnchor="middle" fill="#0B3D3A" fontSize="14" fontWeight="700" fontFamily="monospace">
                  O
                </text>

                <circle cx="228" cy="74" r="15" fill="#EEF9F6" stroke="#137A6F" strokeWidth="2" />
                <text x="228" y="79" textAnchor="middle" fill="#0B3D3A" fontSize="13" fontWeight="700" fontFamily="monospace">
                  O
                </text>

                <circle cx="180" cy="98" r="21" fill="#0B3D3A" stroke="#C9962E" strokeWidth="2.2" />
                <text x="180" y="104" textAnchor="middle" fill="#FBF8F1" fontSize="15" fontWeight="700" fontFamily="monospace">
                  Si
                </text>

                <rect x="78" y="150" width="204" height="22" rx="6" fill="#EEF9F6" stroke="#137A6F" strokeWidth="1.2" />
                <text x="180" y="165" textAnchor="middle" fill="#0B3D3A" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Mạng không gian silicate / aluminosilicate
                </text>
              </svg>
            </div>
          </div>

          <p className="mt-4 text-left text-[15px] leading-relaxed text-[#17262B] md:text-justify md:text-base">
            Đơn vị cấu trúc cơ bản của nhiều khoáng silicate là tứ diện SiO₄, với silicon ở tâm và oxygen ở bốn đỉnh. Các tứ diện liên kết qua oxygen chung tạo mạch, lớp hoặc mạng không gian. Aluminium có thể tham gia mạng aluminosilicate. Cấu trúc góp phần tạo độ cứng, khả năng chịu nhiệt và độ bền hóa học.
          </p>
        </article>
      </div>

      {/* 2.4. Dây chuyền 6 công đoạn sản xuất gốm tương tác (Interactive Stepper) */}
      <article className="rounded-[16px] border border-[#E3DAC3] bg-[#FBF8F1]/85 p-5 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DAC3] pb-3.5">
          <div className="flex items-center gap-2.5 text-left">
            <span className="inline-flex items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tabular-nums text-[#C9962E]">
              2.4
            </span>
            <h3 className="text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
              Dây chuyền 6 công đoạn sản xuất gốm tương tác
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[12px] bg-[#0B3D3A] px-4 py-2 text-xs md:text-sm font-bold text-[#FBF8F1] shadow-sm transition-all duration-200 hover:bg-[#137A6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                  <span>Chạy mô phỏng quy trình</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#C9962E] bg-[#FDF5E4] px-3.5 py-2 text-xs md:text-sm font-bold text-[#0B3D3A] transition-all duration-200 hover:bg-[#F6EBCB] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
            >
              <span>Bước tiếp theo</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleResetStepper}
              disabled={activeStepIndex === 0 && !isPlaying}
              aria-label="Đặt lại công đoạn đầu tiên"
              className={`inline-flex h-[42px] w-[42px] items-center justify-center rounded-[12px] border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A] ${
                activeStepIndex > 0 || isPlaying
                  ? 'cursor-pointer border-[#CBBF9F] bg-white text-[#0B3D3A] hover:border-[#0B3D3A] hover:bg-[#F3EDDD]'
                  : 'cursor-not-allowed border-[#E3DAC3] bg-white/60 text-[#A99C7A]'
              }`}
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Thanh 6 bước bấm chọn trực quan */}
        <div
          role="tablist"
          aria-label="Chọn công đoạn trong quy trình sản xuất gốm"
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CERAMIC_STEPS.map((item, idx) => {
            const isActive = idx === activeStepIndex;
            const isPast = idx < activeStepIndex;

            return (
              <button
                key={`ceramic-step-${item.step}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStepIndex(idx);
                }}
                className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-between rounded-[12px] border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                  isActive
                    ? 'border-[#0B3D3A] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                    : isPast
                      ? 'border-[#137A6F]/45 bg-[#EEF9F6] text-[#0B3D3A] hover:border-[#0B3D3A]'
                      : 'border-[#E3DAC3] bg-white text-[#17262B] hover:border-[#C9962E] hover:bg-[#FDF5E4]/60'
                }`}
              >
                <span
                  className={`text-[11px] font-bold tabular-nums uppercase ${
                    isActive ? 'text-[#C9962E]' : 'text-[#8A6414]'
                  }`}
                >
                  Bước 0{item.step}
                </span>
                <span className="mt-0.5 text-xs md:text-[13px] font-bold leading-snug">
                  {item.title.replace(/^\d+\.\s*/, '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chi tiết công đoạn + thanh trạng thái nhiệt độ & bản chất biến đổi */}
        <div className="mt-4 rounded-[14px] border border-[#E3DAC3] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold tracking-wider text-[#137A6F] uppercase tabular-nums">
                Công đoạn {currentStep.step}/6
              </p>
              <h4 className="font-display text-xl md:text-2xl font-bold text-[#0B3D3A]">
                {currentStep.title}
              </h4>
            </div>

            {/* Nhãn bản chất biến đổi */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs md:text-[13px] font-bold ${
                currentStep.badgeType === 'chemical'
                  ? 'border-[#C2553A]/45 bg-[#FBE9E3] text-[#9C3520]'
                  : currentStep.badgeType === 'physical'
                    ? 'border-[#0284C7]/40 bg-[#E0F2FE] text-[#075985]'
                    : 'border-[#E3DAC3] bg-[#F3EDDD] text-[#0B3D3A]'
              }`}
            >
              {currentStep.badgeType === 'chemical' ? (
                <Flame className="h-4 w-4 shrink-0 text-[#C2553A]" aria-hidden="true" />
              ) : currentStep.badgeType === 'physical' ? (
                <Shapes className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              ) : currentStep.step === 1 || currentStep.step === 4 ? (
                <Droplets className="h-4 w-4 shrink-0 text-[#137A6F]" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
              )}
              <span>{currentStep.badgeText}</span>
            </span>
          </div>

          <p className="mt-2.5 text-left text-[15px] md:text-base font-semibold leading-relaxed text-[#0B3D3A]">
            {currentStep.description}
          </p>
          <p className="mt-1.5 text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
            {currentStep.detailNote}
          </p>

          {/* Thanh trạng thái nhiệt độ & bản chất biến đổi */}
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E3DAC3] pt-4 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0B3D3A]">
                <span className="flex items-center gap-1.5 uppercase">
                  <Thermometer className="h-4 w-4 shrink-0 text-[#C2553A]" aria-hidden="true" />
                  <span>Trạng thái nhiệt độ</span>
                </span>
                <span className="text-[#8A6414]">{currentStep.tempLabel}</span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E3DAC3]/75">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${currentStep.tempBarWidthClass} ${currentStep.tempBarColorClass}`}
                />
              </div>
            </div>

            <div className="rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B3D3A] uppercase">
                <Layers className="h-4 w-4 shrink-0 text-[#137A6F]" aria-hidden="true" />
                <span>Bản chất biến đổi</span>
              </div>
              <p className="mt-1.5 text-left text-sm font-semibold text-[#17262B]">
                {currentStep.badgeType === 'chemical'
                  ? 'Biến đổi hóa học ở nhiệt độ cao: tái cấu trúc khoáng silicate tạo pha gốm bền chắc.'
                  : currentStep.badgeType === 'physical'
                    ? 'Biến đổi vật lí: thay đổi hình dáng hoặc bay hơi ẩm H₂O, chưa tạo chất mới.'
                    : 'Công đoạn hỗ trợ kỹ thuật: phối trộn, phủ men hoặc kiểm soát làm nguội sản phẩm.'}
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
