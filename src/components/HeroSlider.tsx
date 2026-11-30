import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Stamp } from 'lucide-react';

export interface HeroSlide {
  src: string;
  label: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/hero-trang-an.png',
    label: 'Quần thể danh thắng Tràng An',
    alt: 'Quần thể danh thắng Tràng An với núi đá vôi và dòng sông uốn lượn',
  },
  {
    src: '/images/hero-tam-coc-bich-dong.png',
    label: 'Tam Cốc – Bích Động',
    alt: 'Danh thắng Tam Cốc – Bích Động với dòng sông Ngô Đồng và cánh đồng lúa',
  },
  {
    src: '/images/hero-hang-mua.png',
    label: 'Đỉnh Hang Múa – Ninh Bình',
    alt: 'Đỉnh Ngọa Long – Hang Múa nhìn xuống thung lũng núi đá vôi Ninh Bình',
  },
  {
    src: '/images/hero-co-do-hoa-lu.png',
    label: 'Cố đô Hoa Lư',
    alt: 'Quần thể di tích Cố đô Hoa Lư giữa núi non và đồng lúa Ninh Bình',
  },
  {
    src: '/images/hero-cuc-phuong.png',
    label: 'Vườn quốc gia Cúc Phương',
    alt: 'Rừng nguyên sinh Vườn quốc gia Cúc Phương với cây cổ thụ xanh mát',
  },
  {
    src: '/images/hero-chua-tam-chuc.png',
    label: 'Chùa Tam Chúc',
    alt: 'Toàn cảnh quần thể danh thắng Chùa Tam Chúc bên núi đá vôi và mặt nước',
  },
  {
    src: '/images/hero-bien-giao-thuy.png',
    label: 'Biển Giao Thủy',
    alt: 'Hệ sinh thái rừng ngập mặn và vùng ven biển Giao Thủy lúc hoàng hôn',
  },
  {
    src: '/images/hero-ha-nam-ninh-binh.jpg',
    label: 'Danh thắng Hà Nam – Ninh Bình',
    alt: 'Toàn cảnh vùng non nước danh thắng Hà Nam – Ninh Bình nhìn từ trên cao',
  },
];

const SLIDE_DURATION_MS = 6000;
const SWIPE_THRESHOLD_PX = 40;

interface HeroSliderProps {
  onStartJourney: () => void;
}

export function HeroSlider({ onStartJourney }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchHolding, setIsTouchHolding] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  // Track which background images have been unlocked for smooth 4G preloading
  const [unlockedSlides, setUnlockedSlides] = useState<Record<number, boolean>>({ 0: true });

  const remainingMsRef = useRef(SLIDE_DURATION_MS);
  const startedAtRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const isPaused = isHovered || isTouchHolding || isTabHidden;

  // Sync desktop viewport detection (md: >= 768px)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => {
      mediaQuery.removeEventListener('change', updateMatch);
    };
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const normalized =
        ((targetIdx % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;

      setActiveIndex((current) => {
        if (current === normalized) {
          return current;
        }
        setPrevIndex(current);
        return normalized;
      });

      setUnlockedSlides((prev) =>
        prev[normalized] ? prev : { ...prev, [normalized]: true }
      );
      remainingMsRef.current = SLIDE_DURATION_MS;
    },
    []
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  // Clear prevIndex after the 1.2s crossfade completes
  useEffect(() => {
    if (prevIndex === null) {
      return;
    }
    const clearTimer = window.setTimeout(() => {
      setPrevIndex(null);
    }, 1250);
    return () => window.clearTimeout(clearTimer);
  }, [prevIndex]);

  // Pause slider when browser tab becomes hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Preload subsequent slides sequentially in background only on desktop (saves 4G on mobile)
  useEffect(() => {
    if (!isDesktop) {
      return;
    }

    let cancelled = false;

    const preloadSequentially = async () => {
      await new Promise((resolve) => window.setTimeout(resolve, 400));

      for (let i = 1; i < HERO_SLIDES.length; i += 1) {
        if (cancelled) return;
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = HERO_SLIDES[i].src;
        });
        if (!cancelled) {
          setUnlockedSlides((prev) => (prev[i] ? prev : { ...prev, [i]: true }));
        }
      }
    };

    void preloadSequentially();

    return () => {
      cancelled = true;
    };
  }, [isDesktop]);

  // Pause-aware 6-second auto-advance timer synchronized with dot progress bar (desktop md+ only)
  useEffect(() => {
    if (!isDesktop || isPaused) {
      return;
    }

    startedAtRef.current = performance.now();
    const waitMs = Math.max(50, remainingMsRef.current);

    const timerId = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS;
      setActiveIndex((current) => {
        setPrevIndex(current);
        const next = (current + 1) % HERO_SLIDES.length;
        setUnlockedSlides((prev) => (prev[next] ? prev : { ...prev, [next]: true }));
        return next;
      });
    }, waitMs);

    return () => {
      window.clearTimeout(timerId);
      const elapsed = performance.now() - startedAtRef.current;
      if (elapsed > 0 && elapsed < waitMs) {
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
      }
    };
  }, [activeIndex, isDesktop, isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    setIsTouchHolding(true);
    const touch = e.touches[0];
    if (touch) {
      touchStartXRef.current = touch.clientX;
      touchStartYRef.current = touch.clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    setIsTouchHolding(false);
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    const touch = e.changedTouches[0];
    if (startX === null || startY === null || !touch) {
      return;
    }

    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;

    // Trigger horizontal slide change only when swipe is predominantly horizontal
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleTouchCancel = () => {
    setIsTouchHolding(false);
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Ảnh bìa danh thắng Ninh Bình"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden bg-[#0B3D3A] text-[#FBF8F1] sm:min-h-[540px] lg:min-h-[600px]"
    >
      {/* Background Slides (Crossfade 1.2s + Ken Burns 1.0 -> 1.08) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          const isExiting = idx === prevIndex;
          const shouldRenderImg = idx === 0 || isCurrent || isExiting || unlockedSlides[idx];

          if (!shouldRenderImg) {
            return null;
          }

          return (
            <div
              key={slide.src}
              className={`hero-slide-fade absolute inset-0 overflow-hidden ${
                isCurrent ? 'z-[2] opacity-100' : isExiting ? 'z-[1] opacity-0' : 'z-0 opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                className={`h-full w-full object-cover object-center ${
                  isDesktop && (isCurrent || isExiting) ? 'hero-ken-burns-active' : 'scale-100'
                } ${isPaused ? 'hero-ken-burns-paused' : ''}`}
              />
            </div>
          );
        })}
      </div>

      {/* Deep Emerald-Teal (#0B3D3A) Overlays on Left Side & Lower Half for WCAG AA Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-[#0B3D3A]/92 via-[#0B3D3A]/68 to-[#0B3D3A]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#0B3D3A]/95 via-[#0B3D3A]/40 to-[#0B3D3A]/20"
      />

      {/* Subtle Geometric-Molecular Pattern at 6% Opacity */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] h-full w-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-hex-heritage"
            width="64"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="32,2 60,16 60,40 32,54 4,40 4,16"
              fill="none"
              stroke="#FBF8F1"
              strokeWidth="1.2"
            />
            <circle cx="32" cy="28" r="3" fill="#C9962E" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-hex-heritage)" />
      </svg>

      {/* Main Hero Copy & Primary CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:py-24">
        <div className="max-w-none">
          <h1 className="font-display text-[23px] min-[375px]:text-[26px] sm:text-4xl lg:text-[32px] xl:text-[42px] font-bold leading-[1.2] tracking-tight text-[#FBF8F1] whitespace-normal lg:whitespace-nowrap">
            HỘ CHIẾU DU LỊCH <span className="whitespace-nowrap">HÓA HỌC</span>{' '}
            <span className="whitespace-nowrap">TỈNH NINH BÌNH</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-[#F3EDDD]">
            Khám phá di sản – Giải mã hóa học – Kết nối tri thức.
          </p>

          <p className="mt-3 max-w-2xl text-[15px] md:text-base leading-relaxed text-[#DCEFEA]/95">
            Hành trình liên kết 12 điểm đến thiên nhiên, danh thắng và làng nghề truyền thống
            trên địa bàn tỉnh Ninh Bình qua lăng kính khoa học hóa học hiện đại.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={onStartJourney}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#C9962E] px-6 py-3 text-sm font-bold whitespace-nowrap text-[#0B3D3A] shadow-sm transition-all duration-300 ease-out hover:bg-[#d8a53d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1] sm:text-base"
            >
              <span>Bắt đầu hành trình</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#/ho-chieu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#FBF8F1]/45 bg-[#0B3D3A]/50 px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#FBF8F1] backdrop-blur-sm transition-all duration-300 ease-out hover:bg-[#FBF8F1]/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] sm:text-base"
            >
              <Stamp className="h-4 w-4 text-[#F6EBCB]" aria-hidden="true" />
              <span>Mở Hộ chiếu</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
