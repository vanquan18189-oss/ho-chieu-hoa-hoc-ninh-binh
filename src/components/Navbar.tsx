import { Compass, Home, Map, Stamp } from 'lucide-react';

export type ActiveRoute = 'home' | 'station' | 'passport' | 'map' | 'not-found';

interface NavbarProps {
  activeRoute: ActiveRoute;
  stampedCount: number;
  totalStations: number;
}

export function Navbar({ activeRoute, stampedCount, totalStations }: NavbarProps) {
  const isHome = activeRoute === 'home';
  const isPassport = activeRoute === 'passport';
  const isMap = activeRoute === 'map';

  return (
    <>
      {/* Desktop Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface-50)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--primary-900)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--primary-900)] text-[var(--accent-500)]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              Hộ Chiếu Hóa Học Ninh Bình
            </span>
          </a>

          {/* Zone 2: Desktop concise nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#/"
              className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                isHome
                  ? 'text-[var(--primary-900)]'
                  : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
              }`}
            >
              Trang chủ
              {isHome && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                />
              )}
            </a>

            <a
              href="#/ho-chieu"
              className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                isPassport
                  ? 'text-[var(--primary-900)]'
                  : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
              }`}
            >
              Hộ chiếu
              {isPassport && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                />
              )}
            </a>

            <a
              href="#/ban-do"
              className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                isMap
                  ? 'text-[var(--primary-900)]'
                  : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
              }`}
            >
              Bản đồ
              {isMap && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                />
              )}
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center">
            <a
              href="#/ho-chieu"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[12px] bg-[var(--primary-900)] px-4 py-2 text-xs md:text-[13px] font-semibold whitespace-nowrap text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
            >
              <Stamp className="h-4 w-4 text-[var(--accent-500)]" aria-hidden="true" />
              <span className="tabular-nums">
                Dấu trạm {stampedCount}/{totalStations}
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Thanh điều hướng di động"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-[var(--line)] bg-[#FBF8F1]/92 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-3 items-center px-2">
          <a
            href="#/"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[12px] px-2 py-1.5 text-xs md:text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isHome
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            <span>Trang chủ</span>
            {isHome && (
              <span
                aria-hidden="true"
                className="h-[3px] w-8 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/ho-chieu"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[12px] px-2 py-1.5 text-xs md:text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isPassport
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Stamp className="h-5 w-5" aria-hidden="true" />
            <span>Hộ chiếu</span>
            {isPassport && (
              <span
                aria-hidden="true"
                className="h-[3px] w-8 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/ban-do"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-[12px] px-2 py-1.5 text-xs md:text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isMap
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Map className="h-5 w-5" aria-hidden="true" />
            <span>Bản đồ</span>
            {isMap && (
              <span
                aria-hidden="true"
                className="h-[3px] w-8 rounded-full bg-[#C9962E]"
              />
            )}
          </a>
        </div>
      </nav>
    </>
  );
}
