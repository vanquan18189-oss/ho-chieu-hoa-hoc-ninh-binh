import { BookOpen, Compass, Home, Map, Newspaper, Stamp } from 'lucide-react';
import type { ComponentType } from 'react';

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
  icon: ComponentType<{ className?: string }>;
}> = [
  { route: 'home', href: '#/', label: 'Trang chủ', icon: Home },
  { route: 'about', href: '#/gioi-thieu', label: 'Giới thiệu', icon: BookOpen },
  { route: 'news', href: '#/tin-tuc', label: 'Tin tức', icon: Newspaper },
  { route: 'passport', href: '#/ho-chieu', label: 'Hộ chiếu', icon: Stamp },
  { route: 'map', href: '#/ban-do', label: 'Bản đồ', icon: Map },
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
          className="hidden items-center md:flex md:gap-4 lg:gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            const IconComponent = item.icon;
            return (
              <a
                key={item.route}
                href={item.href}
                className={`relative inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[13px] lg:text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)] ${
                  isActive
                    ? 'bg-[#0B3D3A]/10 text-[#0B3D3A] shadow-sm'
                    : 'text-[#0B3D3A] hover:bg-[#0B3D3A]/8 hover:text-[#0B3D3A]'
                }`}
              >
                <IconComponent className="h-4 w-4 text-[#0B3D3A]" aria-hidden="true" />
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-0.5 h-[2.5px] rounded-full bg-[#C9962E]"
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
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center justify-between gap-1.5 overflow-x-auto px-3 py-1.5 sm:justify-start sm:gap-4 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            const IconComponent = item.icon;
            return (
              <a
                key={item.route}
                href={item.href}
                className={`relative inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-[8px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)] ${
                  isActive
                    ? 'bg-[#0B3D3A]/10 text-[#0B3D3A] shadow-sm'
                    : 'text-[#0B3D3A] hover:bg-[#0B3D3A]/8 hover:text-[#0B3D3A]'
                }`}
              >
                <IconComponent className="h-3.5 w-3.5 text-[#0B3D3A]" aria-hidden="true" />
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0.5 h-[2.5px] rounded-full bg-[#C9962E]"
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

