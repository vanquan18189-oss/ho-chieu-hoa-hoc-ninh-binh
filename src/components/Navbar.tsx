import { Compass } from 'lucide-react';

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

const NAV_ITEMS: ReadonlyArray<{
  route: ActiveRoute;
  href: string;
  label: string;
}> = [
  { route: 'home', href: '#/', label: 'Trang chủ' },
  { route: 'about', href: '#/gioi-thieu', label: 'Giới thiệu' },
  { route: 'news', href: '#/tin-tuc', label: 'Tin tức' },
  { route: 'passport', href: '#/ho-chieu', label: 'Hộ chiếu' },
  { route: 'map', href: '#/ban-do', label: 'Bản đồ' },
];

export function Navbar({ activeRoute }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface-50)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-5 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#/"
          className="flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-[var(--primary-900)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] sm:gap-2.5 md:shrink-0"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--primary-900)] text-[var(--accent-500)] sm:h-9 sm:w-9">
            <Compass className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <span className="truncate font-display text-[15px] font-bold tracking-tight sm:text-base lg:text-lg">
            Hộ Chiếu Hóa Học Ninh Bình
          </span>
        </a>

        {/* Zone 2: Desktop concise nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center md:flex md:gap-5 lg:gap-7 xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.href}
                className={`relative py-1 text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-500)] ${
                  isActive
                    ? 'text-[var(--primary-900)]'
                    : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mobile horizontal navigation bar (always visible directly beneath brand logo) */}
      <nav
        aria-label="Điều hướng di động"
        className="border-t border-[var(--line)]/70 bg-[var(--surface-50)]/95 md:hidden"
      >
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 py-1 sm:justify-start sm:gap-6 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.href}
                className={`relative inline-flex min-h-[36px] shrink-0 items-center px-1.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)] ${
                  isActive
                    ? 'text-[var(--primary-900)]'
                    : 'text-[var(--ink-600)] hover:text-[var(--primary-900)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1.5 bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-500)]"
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
