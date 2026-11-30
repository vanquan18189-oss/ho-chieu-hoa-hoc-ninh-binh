import { useEffect, useRef, useState } from 'react';
import {
  Beaker,
  Droplets,
  FlaskConical,
  Info,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';

type FilterState = 'before' | 'filtering' | 'after';

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export function EcoFilterLab() {
  const [filterState, setFilterState] = useState<FilterState>('before');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const timerRef = useRef<number | null>(null);
  const soundTimersRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const clearAllTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    soundTimersRef.current.forEach((id) => window.clearTimeout(id));
    soundTimersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playSingleDroplet = (startFreq: number, endFreq: number, peakGain: number) => {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext || (window as WebkitAudioWindow).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.068);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Ignore safely if browser blocks Web Audio API
    }
  };

  const playDropletSequence = () => {
    if (!soundEnabled) return;

    const droplets: Array<{ delay: number; startFreq: number; endFreq: number; gain: number }> = [
      { delay: 40, startFreq: 620, endFreq: 1240, gain: 0.06 },
      { delay: 230, startFreq: 710, endFreq: 1380, gain: 0.07 },
      { delay: 440, startFreq: 660, endFreq: 1300, gain: 0.065 },
      { delay: 650, startFreq: 760, endFreq: 1480, gain: 0.07 },
    ];

    droplets.forEach((drop) => {
      const id = window.setTimeout(() => {
        playSingleDroplet(drop.startFreq, drop.endFreq, drop.gain);
      }, drop.delay);
      soundTimersRef.current.push(id);
    });
  };

  const handleStartFilter = () => {
    if (filterState !== 'before') return;
    clearAllTimers();
    setFilterState('filtering');
    playDropletSequence();
    timerRef.current = window.setTimeout(() => {
      setFilterState('after');
      timerRef.current = null;
    }, 850);
  };

  const handleReset = () => {
    clearAllTimers();
    setFilterState('before');
  };

  const isFiltered = filterState === 'after';
  const isFiltering = filterState === 'filtering';

  return (
    <div className="mt-4 space-y-5">
      {/* 1. Hướng dẫn thí nghiệm: Dụng cụ, Vật liệu, Cách tiến hành */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-[12px] border border-[#E3DAC3] bg-white p-3.5 text-left">
          <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            <Beaker className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
            <span>Dụng cụ</span>
          </p>
          <p className="mt-1.5 text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify md:text-[15px]">
            Chai nhựa trong suốt, cốc, giấy chỉ thị pH.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E3DAC3] bg-white p-3.5 text-left">
          <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            <Layers className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
            <span>Vật liệu</span>
          </p>
          <p className="mt-1.5 text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify md:text-[15px]">
            Sỏi, cát sạch, xơ dừa, than hoạt tính.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E3DAC3] bg-white p-3.5 text-left">
          <p className="flex items-center gap-1.5 text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            <FlaskConical className="h-4 w-4 shrink-0 text-[#137A6F]" aria-hidden="true" />
            <span>Cách tiến hành</span>
          </p>
          <p className="mt-1.5 text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify md:text-[15px]">
            Cho nước pha đất sạch đi qua cột lọc; so sánh màu sắc, độ đục và pH trước – sau lọc. Nước có thể giảm độ đục; pH có thể thay đổi tùy điều kiện.
          </p>
        </div>
      </div>

      {/* 2. Mô phỏng cột lọc sinh thái tương tác */}
      <div className="rounded-[14px] border border-[#E3DAC3] bg-white p-4 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DAC3] pb-3.5">
          <div>
            <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#137A6F] uppercase">
              Mô phỏng tương tác · Trước &amp; Sau lọc
            </p>
            <h4 className="mt-0.5 text-left font-sans text-base md:text-lg font-bold text-[#0B3D3A]">
              Sơ đồ cột lọc nước sinh thái 4 tầng
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStartFilter}
              disabled={filterState !== 'before'}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-[12px] px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                filterState === 'before'
                  ? 'cursor-pointer bg-[#0B3D3A] text-[#FBF8F1] shadow-sm hover:bg-[#137A6F] active:scale-[0.98]'
                  : 'cursor-not-allowed border border-[#E3DAC3] bg-[#F3EDDD]/70 text-[#8B8E8F]'
              }`}
            >
              <Play className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
              <span>{isFiltering ? 'Đang lọc...' : 'Tiến hành lọc'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={filterState === 'before'}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D3A] ${
                filterState !== 'before'
                  ? 'cursor-pointer border-[#CBBF9F] bg-[#FBF8F1] text-[#0B3D3A] hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]'
                  : 'cursor-not-allowed border-[#E3DAC3] bg-white/60 text-[#A99C7A]'
              }`}
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Làm lại</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? 'Tắt âm thanh giọt nước' : 'Bật âm thanh giọt nước'
              }
              title={
                soundEnabled ? 'Tắt âm thanh giọt nước' : 'Bật âm thanh giọt nước'
              }
              className="inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] text-[#0B3D3A] transition-all duration-200 hover:border-[#C9962E] hover:bg-[#F3EDDD] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 shrink-0 text-[#137A6F]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 shrink-0 text-[#8B8E8F]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Cột trái: Sơ đồ SVG cột lọc xếp tầng */}
          <div className="flex flex-col items-center justify-center rounded-[12px] border border-[#E3DAC3] bg-[#FBF8F1] p-4 lg:col-span-5">
            <svg
              viewBox="0 0 320 385"
              role="img"
              aria-label={
                isFiltered
                  ? 'Sơ đồ cột lọc nước sinh thái sau lọc: nước thu được ở cốc dưới trong hơn'
                  : 'Sơ đồ cột lọc nước sinh thái trước lọc: nước pha đất đục ở phần trên cột lọc'
              }
              className="h-auto w-full max-w-[290px]"
            >
              <defs>
                <clipPath id="eco-column-clip">
                  <path d="M58 26 L182 26 L182 214 L132 252 L132 266 L108 266 L108 252 L58 214 Z" />
                </clipPath>
                <clipPath id="eco-beaker-clip">
                  <path d="M74 286 L166 286 L166 356 Q166 364 158 364 L82 364 Q74 364 74 356 Z" />
                </clipPath>
              </defs>

              {/* Vùng bên trong chai cột lọc */}
              <g clipPath="url(#eco-column-clip)">
                {/* Nước pha đất đục ở phần trên (giảm mực nước sau lọc) */}
                <rect
                  x="55"
                  y={isFiltered ? 82 : 42}
                  width="130"
                  height={isFiltered ? 20 : 60}
                  fill="#9A744B"
                  className="transition-all duration-700 ease-in-out"
                />
                {/* Hạt đất lơ lửng trong nước đục */}
                <g
                  className={`transition-opacity duration-500 ${
                    isFiltered ? 'opacity-25' : 'opacity-80'
                  }`}
                >
                  <circle cx="82" cy="70" r="2.2" fill="#5D4226" />
                  <circle cx="112" cy="60" r="2.8" fill="#5D4226" />
                  <circle cx="144" cy="74" r="2.1" fill="#5D4226" />
                  <circle cx="98" cy="84" r="2.5" fill="#5D4226" />
                  <circle cx="158" cy="58" r="2" fill="#5D4226" />
                </g>

                {/* Tầng 1: Xơ dừa */}
                <rect x="55" y="96" width="130" height="32" fill="#A9743D" />
                <g stroke="#7A4F24" strokeWidth="1.4" opacity="0.65">
                  <line x1="68" y1="104" x2="94" y2="112" />
                  <line x1="106" y1="118" x2="138" y2="108" />
                  <line x1="142" y1="105" x2="170" y2="120" />
                  <line x1="76" y1="120" x2="102" y2="124" />
                </g>

                {/* Tầng 2: Cát sạch */}
                <rect x="55" y="128" width="130" height="32" fill="#E3CCA0" />
                <g fill="#B39664" opacity="0.7">
                  <circle cx="76" cy="138" r="1.4" />
                  <circle cx="98" cy="148" r="1.5" />
                  <circle cx="122" cy="137" r="1.4" />
                  <circle cx="146" cy="150" r="1.5" />
                  <circle cx="164" cy="141" r="1.4" />
                  <circle cx="86" cy="154" r="1.3" />
                  <circle cx="132" cy="153" r="1.3" />
                </g>

                {/* Tầng 3: Than hoạt tính */}
                <rect x="55" y="160" width="130" height="32" fill="#2A3437" />
                <g fill="#4E5B5F" opacity="0.8">
                  <circle cx="75" cy="172" r="2.6" />
                  <circle cx="95" cy="180" r="2.8" />
                  <circle cx="116" cy="170" r="2.4" />
                  <circle cx="138" cy="182" r="2.7" />
                  <circle cx="158" cy="173" r="2.5" />
                  <circle cx="84" cy="186" r="2" />
                  <circle cx="128" cy="186" r="2.2" />
                </g>

                {/* Tầng 4: Sỏi + cổ chai */}
                <rect x="55" y="192" width="130" height="75" fill="#9DA3A6" />
                <g fill="#6B7275" stroke="#4D5457" strokeWidth="1">
                  <ellipse cx="78" cy="204" rx="7" ry="5" />
                  <ellipse cx="98" cy="208" rx="8" ry="5.5" />
                  <ellipse cx="120" cy="203" rx="7.5" ry="5" />
                  <ellipse cx="142" cy="207" rx="8" ry="5.5" />
                  <ellipse cx="163" cy="204" rx="6.5" ry="5" />
                  <ellipse cx="108" cy="222" rx="7" ry="5" />
                  <ellipse cx="130" cy="224" rx="7.5" ry="5" />
                  <ellipse cx="119" cy="238" rx="6.5" ry="4.5" />
                </g>
              </g>

              {/* Viền chai nhựa trong suốt */}
              <path
                d="M58 22 L58 214 L108 252 L108 266 L132 266 L132 252 L182 214 L182 22"
                fill="none"
                stroke="#0B3D3A"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <ellipse
                cx="120"
                cy="22"
                rx="62"
                ry="5"
                fill="none"
                stroke="#0B3D3A"
                strokeWidth="2"
                opacity="0.55"
              />

              {/* Giọt nước nhỏ xuống khi đang lọc */}
              <g
                className={`transition-opacity duration-300 ${
                  isFiltering ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <path
                  d="M120 269 C120 269 125 276 125 279 A5 5 0 1 1 115 279 C115 276 120 269 120 269 Z"
                  fill="#137A6F"
                />
                <path
                  d="M120 292 C120 292 124 298 124 301 A4 4 0 1 1 116 301 C116 298 120 292 120 292 Z"
                  fill="#137A6F"
                />
              </g>

              {/* Cốc thu nước sau lọc */}
              <g clipPath="url(#eco-beaker-clip)">
                <rect
                  x="72"
                  y={isFiltered ? 312 : isFiltering ? 344 : 366}
                  width="96"
                  height={isFiltered ? 55 : isFiltering ? 24 : 0}
                  fill="#CFECE5"
                  className="transition-all duration-700 ease-in-out"
                />
                <ellipse
                  cx="120"
                  cy={isFiltered ? 312 : 344}
                  rx="46"
                  ry="4"
                  fill="#E4F6F2"
                  opacity={isFiltered || isFiltering ? 0.9 : 0}
                  className="transition-all duration-700 ease-in-out"
                />
              </g>

              <path
                d="M70 282 L74 286 L74 356 Q74 364 82 364 L158 364 Q166 364 166 356 L166 286 L170 282"
                fill="none"
                stroke="#0B3D3A"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Nhãn chú thích các tầng bên phải */}
              <g
                fill="#0B3D3A"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                <line x1="186" y1="68" x2="202" y2="68" stroke="#9A744B" strokeWidth="1.6" />
                <text x="206" y="72">
                  Nước pha đất đục
                </text>

                <line x1="186" y1="112" x2="202" y2="112" stroke="#A9743D" strokeWidth="1.6" />
                <text x="206" y="116">
                  Xơ dừa
                </text>

                <line x1="186" y1="144" x2="202" y2="144" stroke="#B39664" strokeWidth="1.6" />
                <text x="206" y="148">
                  Cát sạch
                </text>

                <line x1="186" y1="176" x2="202" y2="176" stroke="#2A3437" strokeWidth="1.6" />
                <text x="206" y="180">
                  Than hoạt tính
                </text>

                <line x1="186" y1="208" x2="202" y2="208" stroke="#6B7275" strokeWidth="1.6" />
                <text x="206" y="212">
                  Sỏi
                </text>

                <line x1="172" y1="330" x2="202" y2="330" stroke="#137A6F" strokeWidth="1.6" />
                <text x="206" y="328">
                  Cốc thu nước
                </text>
                <text
                  x="206"
                  y="343"
                  fill={isFiltered ? '#2E8B57' : '#4A5B60'}
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {isFiltered
                    ? '(Đã lọc · Trong hơn)'
                    : isFiltering
                      ? '(Đang chảy xuống...)'
                      : '(Chưa lọc)'}
                </text>
              </g>
            </svg>

            <p className="mt-2 flex items-center gap-1.5 text-center text-xs font-semibold text-[#4A5B60]">
              <Droplets className="h-3.5 w-3.5 shrink-0 text-[#137A6F]" aria-hidden="true" />
              <span>
                Trạng thái:{' '}
                <strong className="text-[#0B3D3A]">
                  {isFiltered
                    ? 'Đã lọc xong (sau lọc)'
                    : isFiltering
                      ? 'Đang cho nước đi qua cột lọc...'
                      : 'Trước lọc (mẫu nước pha đất đục)'}
                </strong>
              </span>
            </p>
          </div>

          {/* Cột phải: Bảng so sánh Trước lọc & Sau lọc */}
          <div className="space-y-3.5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Thẻ Trước lọc */}
              <div
                className={`rounded-[12px] border p-4 text-left transition-all duration-300 ${
                  !isFiltered
                    ? 'border-[#C9962E] bg-[#FDF5E4]/85 shadow-sm'
                    : 'border-[#E3DAC3] bg-[#FBF8F1]/75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DAC3] pb-2">
                  <span className="text-xs md:text-[13px] font-bold tracking-wider text-[#8A6414] uppercase">
                    Trước lọc
                  </span>
                  <span className="inline-block h-3.5 w-3.5 rounded-full border border-[#7A5933] bg-[#9A744B]" />
                </div>

                <dl className="mt-2.5 space-y-2 text-[14px] leading-relaxed text-[#17262B]">
                  <div>
                    <dt className="font-bold text-[#0B3D3A]">Màu sắc:</dt>
                    <dd className="text-[#4A5B60]">Nâu đục do đất và cặn lơ lửng.</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#0B3D3A]">Độ đục:</dt>
                    <dd className="text-[#4A5B60]">Cao, nhiều hạt rắn lơ lửng.</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#0B3D3A]">pH tham khảo:</dt>
                    <dd className="font-semibold tabular-nums text-[#0B3D3A]">
                      pH ~ 6,5–7,0 (kiểm tra bằng giấy chỉ thị pH).
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Thẻ Sau lọc */}
              <div
                className={`rounded-[12px] border p-4 text-left transition-all duration-300 ${
                  isFiltered
                    ? 'border-[#2E8B57]/60 bg-[#EEF9F2] shadow-sm'
                    : 'border-dashed border-[#CBBF9F] bg-[#FBF8F1]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DAC3] pb-2">
                  <span className="text-xs md:text-[13px] font-bold tracking-wider text-[#137A6F] uppercase">
                    Sau lọc
                  </span>
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full border ${
                      isFiltered
                        ? 'border-[#137A6F] bg-[#CFECE5]'
                        : 'border-dashed border-[#A99C7A] bg-white'
                    }`}
                  />
                </div>

                {isFiltered ? (
                  <dl className="mt-2.5 space-y-2 text-[14px] leading-relaxed text-[#17262B]">
                    <div>
                      <dt className="font-bold text-[#0B3D3A]">Màu sắc:</dt>
                      <dd className="text-[#17262B]">
                        Trong hơn rõ rệt so với mẫu nước pha đất ban đầu.
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#0B3D3A]">Độ đục:</dt>
                      <dd className="text-[#17262B]">
                        Giảm độ đục rõ rệt nhờ giữ cặn qua xơ dừa, cát, than hoạt tính, sỏi (mô phỏng định tính).
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#0B3D3A]">Giá trị pH:</dt>
                      <dd className="text-[#17262B]">
                        pH có thể thay đổi tùy điều kiện vật liệu lọc; cần đo trực tiếp bằng giấy chỉ thị pH.
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-3 text-left text-[14px] leading-relaxed text-[#4A5B60]">
                    Nhấn nút <strong className="text-[#0B3D3A]">“Tiến hành lọc”</strong> để quan sát sự thay đổi màu sắc, độ đục và lưu ý kiểm tra pH sau lọc.
                  </p>
                )}
              </div>
            </div>

            <p className="flex items-start gap-2 rounded-[10px] border border-dashed border-[#CBBF9F] bg-[#FBF8F1] px-3.5 py-2.5 text-left text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
              <span>
                Lưu ý: Đây là mô phỏng định tính minh họa nguyên lý lọc cơ học và hấp phụ trên website.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. Cảnh báo an toàn nổi bật bắt buộc */}
      <div
        role="note"
        aria-label="Cảnh báo an toàn thí nghiệm lọc nước"
        className="flex items-start gap-3 rounded-[12px] border-2 border-[#C44D34]/45 bg-[#FDF1EE] p-4 text-left shadow-sm"
      >
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D34]"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-xs md:text-[13px] font-bold tracking-wider text-[#9C3520] uppercase">
            Cảnh báo an toàn bắt buộc
          </p>
          <p className="text-left text-[14px] leading-relaxed font-semibold text-[#17262B] md:text-justify md:text-[15px]">
            Không dùng muối kim loại nặng độc hại. Nước trong hơn không chứng minh đã loại bỏ ion kim loại nặng hoặc đạt tiêu chuẩn nước uống.
          </p>
        </div>
      </div>
    </div>
  );
}
