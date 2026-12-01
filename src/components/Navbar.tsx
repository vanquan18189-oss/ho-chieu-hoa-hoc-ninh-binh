import { Compass, Home, Info, Map, Newspaper, Stamp } from 'lucide-react';

export type ActiveRoute =
  | 'home'
  | 'about'
  | 'station'
  | 'passport'
  | 'map'
  | 'news'
  | 'not-found';

interface NavbarProps {
  activeRoute: ActiveRoute;
}

export function Navbar({ activeRoute }: NavbarProps) {
  const isHome = activeRoute === 'home';
  const isAbout = activeRoute === 'about';
  const isPassport = activeRoute === 'passport';
  const isMap = activeRoute === 'map';
  const isNews = activeRoute === 'news';

  return (
    <>
      {/* Desktop Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface-50)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:gap-5 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#/"
            className="flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-[var(--primary-900)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] sm:gap-2.5 md:shrink-0"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--primary-900)] text-[var(--accent-500)] sm:h-9 sm:w-9">
              <Compass className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </span>
            <span className="truncate font-display text-[14px] min-[375px]:text-[15px] font-bold tracking-tight sm:text-base lg:text-lg">
              Hộ Chiếu Hóa Học Ninh Bình
            </span>
          </a>

          {/* Zone 2: Desktop concise nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center md:flex md:gap-5 lg:gap-7 xl:gap-8"
          >
            <a
              href="#/"
              className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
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
              href="#/gioi-thieu"
              className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                isAbout
                  ? 'text-[var(--primary-900)]'
                  : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
              }`}
            >
              Giới thiệu
              {isAbout && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                />
              )}
            </a>

            <a
              href="#/tin-tuc"
              className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                isNews
                  ? 'text-[var(--primary-900)]'
                  : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
              }`}
            >
              Tin tức
              {isNews && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                />
              )}
            </a>

            <a
              href="#/ho-chieu"
              className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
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
              className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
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
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Thanh điều hướng di động"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-[var(--line)] bg-[#FBF8F1]/92 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
          <a
            href="#/"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1 text-[10.5px] min-[380px]:text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isHome
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Home className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
            <span>Trang chủ</span>
            {isHome && (
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/gioi-thieu"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1 text-[10.5px] min-[380px]:text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isAbout
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Info className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
            <span>Giới thiệu</span>
            {isAbout && (
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/ho-chieu"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1 text-[10.5px] min-[380px]:text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isPassport
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Stamp className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
            <span>Hộ chiếu</span>
            {isPassport && (
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/ban-do"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1 text-[10.5px] min-[380px]:text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isMap
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Map className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
            <span>Bản đồ</span>
            {isMap && (
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full bg-[#C9962E]"
              />
            )}
          </a>

          <a
            href="#/tin-tuc"
            className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1 text-[10.5px] min-[380px]:text-xs font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${
              isNews
                ? 'text-[#0B3D3A]'
                : 'text-[var(--ink-600)] hover:text-[#0B3D3A]'
            }`}
          >
            <Newspaper className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" aria-hidden="true" />
            <span>Tin tức</span>
            {isNews && (
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full bg-[#C9962E]"
              />
            )}
          </a>
        </div>
      </nav>
    </>
  );
}
