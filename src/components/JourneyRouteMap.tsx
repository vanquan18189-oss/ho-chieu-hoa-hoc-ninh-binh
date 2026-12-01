import { ArrowRight, Check, Compass } from 'lucide-react';
import type { ClusterId, StationPassportRecord } from '../types/station';

interface JourneyRouteMapProps {
  getStationRecord: (stationId: string) => StationPassportRecord;
  selectedCluster?: 'all' | ClusterId;
  showSectionHeader?: boolean;
  className?: string;
}

interface RouteNode {
  code: string;
  shortName: string;
  clusterId: ClusterId;
  x: number;
  y: number;
  labelPlacement?: 'bottom' | 'left';
}

interface ClusterTheme {
  stroke: string;
  glow: string;
  labelActiveClass: string;
  badgeStyle?: { background: string };
}

const CLUSTER_THEMES: Record<ClusterId, ClusterTheme> = {
  'cum-1': {
    stroke: '#0B3D3A',
    glow: '#0B3D3A',
    labelActiveClass: 'font-bold text-[#0B3D3A]',
  },
  'cum-2': {
    stroke: '#C9962E',
    glow: '#C9962E',
    labelActiveClass: 'font-bold text-[#8A6414]',
  },
  'cum-3': {
    stroke: '#1D5C54',
    glow: '#B58222',
    labelActiveClass: 'font-bold text-[#1D5C54]',
    badgeStyle: {
      background: 'linear-gradient(135deg, #0B3D3A 0%, #1D5C54 52%, #B58222 100%)',
    },
  },
};

const CLUSTER_LABELS: {
  id: ClusterId;
  label: string;
  left: string;
  top: string;
  badgeClass: string;
  backgroundStyle?: string;
}[] = [
  {
    id: 'cum-1',
    label: 'CỤM 1 · MẬT MÃ CỦA VẬT CHẤT',
    left: '2.5%',
    top: '2.5%',
    badgeClass: 'border-[#0B3D3A]/25 bg-[#DCEFEA]/95 text-[#0B3D3A]',
  },
  {
    id: 'cum-2',
    label: 'CỤM 2 · MẬT MÃ CỦA CẤU TRÚC',
    left: '36%',
    top: '34.5%',
    badgeClass: 'border-[#C9962E]/45 bg-[#F6EBCB]/95 text-[#8A6414]',
  },
  {
    id: 'cum-3',
    label: 'CỤM 3 · MẬT MÃ CỦA SỰ CHUYỂN HÓA',
    left: '15%',
    top: '67%',
    badgeClass: 'border-[#C9962E]/45 text-[#0B3D3A]',
    backgroundStyle:
      'linear-gradient(90deg, rgba(220, 239, 234, 0.95) 0%, rgba(246, 235, 203, 0.95) 100%)',
  },
];

const ROUTE_NODES: RouteNode[] = [
  // Hàng 1: trái -> phải -> vòng xuống 05
  { code: '01', shortName: 'Núi Ngăm', clusterId: 'cum-1', x: 110, y: 108 },
  { code: '02', shortName: 'Tràng An', clusterId: 'cum-1', x: 315, y: 90 },
  { code: '03', shortName: 'Tam Chúc', clusterId: 'cum-1', x: 525, y: 108 },
  { code: '04', shortName: 'Đúc đồng Tống Xá', clusterId: 'cum-1', x: 735, y: 92 },
  {
    code: '05',
    shortName: 'Lụa Cổ Chất',
    clusterId: 'cum-2',
    x: 895,
    y: 198,
    labelPlacement: 'left',
  },
  // Hàng 2: uốn lượn sang trái (06 -> 07 -> 08 -> 09)
  { code: '06', shortName: 'Cói Kim Sơn', clusterId: 'cum-2', x: 740, y: 302 },
  { code: '07', shortName: 'Hạt gạo quê hương', clusterId: 'cum-2', x: 530, y: 286 },
  { code: '08', shortName: 'Nghề muối vùng biển', clusterId: 'cum-2', x: 320, y: 304 },
  { code: '09', shortName: 'Nước mắm truyền thống', clusterId: 'cum-3', x: 155, y: 288 },
  // Hàng 3: uốn lượn sang phải tới đích (10 -> 11 -> 12)
  { code: '10', shortName: 'Rừng ngập mặn Xuân Thủy', clusterId: 'cum-3', x: 235, y: 476 },
  { code: '11', shortName: 'Rừng Cúc Phương', clusterId: 'cum-3', x: 530, y: 458 },
  { code: '12', shortName: 'Gốm Bồ Bát', clusterId: 'cum-3', x: 825, y: 476 },
];

const ROUTE_SEGMENTS: {
  fromCode: string;
  toCode: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  d: string;
}[] = [
  {
    fromCode: '01',
    toCode: '02',
    x1: 110,
    y1: 108,
    x2: 315,
    y2: 90,
    d: 'M 110 108 C 195 108, 230 90, 315 90',
  },
  {
    fromCode: '02',
    toCode: '03',
    x1: 315,
    y1: 90,
    x2: 525,
    y2: 108,
    d: 'M 315 90 C 400 90, 440 108, 525 108',
  },
  {
    fromCode: '03',
    toCode: '04',
    x1: 525,
    y1: 108,
    x2: 735,
    y2: 92,
    d: 'M 525 108 C 610 108, 650 92, 735 92',
  },
  {
    fromCode: '04',
    toCode: '05',
    x1: 735,
    y1: 92,
    x2: 895,
    y2: 198,
    d: 'M 735 92 C 835 92, 895 128, 895 198',
  },
  {
    fromCode: '05',
    toCode: '06',
    x1: 895,
    y1: 198,
    x2: 740,
    y2: 302,
    d: 'M 895 198 C 895 262, 835 302, 740 302',
  },
  {
    fromCode: '06',
    toCode: '07',
    x1: 740,
    y1: 302,
    x2: 530,
    y2: 286,
    d: 'M 740 302 C 655 302, 615 286, 530 286',
  },
  {
    fromCode: '07',
    toCode: '08',
    x1: 530,
    y1: 286,
    x2: 320,
    y2: 304,
    d: 'M 530 286 C 445 286, 405 304, 320 304',
  },
  {
    fromCode: '08',
    toCode: '09',
    x1: 320,
    y1: 304,
    x2: 155,
    y2: 288,
    d: 'M 320 304 C 250 304, 220 288, 155 288',
  },
  {
    fromCode: '09',
    toCode: '10',
    x1: 155,
    y1: 288,
    x2: 235,
    y2: 476,
    d: 'M 155 288 C 35 288, 35 476, 235 476',
  },
  {
    fromCode: '10',
    toCode: '11',
    x1: 235,
    y1: 476,
    x2: 530,
    y2: 458,
    d: 'M 235 476 C 350 476, 415 458, 530 458',
  },
  {
    fromCode: '11',
    toCode: '12',
    x1: 530,
    y1: 458,
    x2: 825,
    y2: 476,
    d: 'M 530 458 C 645 458, 710 476, 825 476',
  },
];

type NodeStatus = 'completed' | 'next' | 'upcoming';

function getCompletedCircleClasses(clusterId: ClusterId): string {
  switch (clusterId) {
    case 'cum-1':
      return 'border-2 border-[#145A56] bg-[#0B3D3A] text-white ring-4 ring-[#0B3D3A]/20 shadow-[0_8px_18px_rgba(11,61,58,0.28)]';
    case 'cum-2':
      return 'border-2 border-[#E2B552] bg-[#C9962E] text-[#0B3D3A] ring-4 ring-[#C9962E]/30 shadow-[0_8px_18px_rgba(201,150,46,0.34)]';
    case 'cum-3':
      return 'border-[2.5px] border-[#C9962E] text-[#FBF8F1] ring-4 ring-[#C9962E]/25 shadow-[0_8px_20px_rgba(11,61,58,0.28)]';
  }
}

function getNextCircleClasses(clusterId: ClusterId): string {
  switch (clusterId) {
    case 'cum-1':
      return 'border-2 border-[#0B3D3A] bg-[#FBF8F1] text-[#0B3D3A] ring-4 ring-[#0B3D3A]/20 shadow-[0_8px_18px_rgba(11,61,58,0.18)]';
    case 'cum-2':
      return 'border-2 border-[#C9962E] bg-[#FBF8F1] text-[#8A6414] ring-4 ring-[#C9962E]/30 shadow-[0_8px_18px_rgba(201,150,46,0.24)]';
    case 'cum-3':
      return 'border-2 border-[#1D5C54] bg-[#FBF8F1] text-[#1D5C54] ring-4 ring-[#C9962E]/30 shadow-[0_8px_18px_rgba(29,92,84,0.20)]';
  }
}

function getCheckBadgeClasses(clusterId: ClusterId): string {
  switch (clusterId) {
    case 'cum-1':
      return 'bg-[#145A56] text-white border border-white/75';
    case 'cum-2':
      return 'bg-[#0B3D3A] text-[#F6EBCB] border border-white/75';
    case 'cum-3':
      return 'bg-[#C9962E] text-[#0B3D3A] border border-white/75';
  }
}

export function JourneyRouteMap({
  getStationRecord,
  selectedCluster = 'all',
  showSectionHeader = true,
  className = '',
}: JourneyRouteMapProps) {
  const isStationOpenedOrStamped = (code: string): boolean => {
    const rec = getStationRecord(code);
    return rec.stamped || rec.bestScore > 0 || Boolean(rec.updatedAt);
  };

  const firstUnopened = ROUTE_NODES.find((node) => !isStationOpenedOrStamped(node.code));
  const nextCode = firstUnopened?.code ?? null;

  const getNodeStatus = (code: string): NodeStatus => {
    if (isStationOpenedOrStamped(code)) return 'completed';
    if (code === nextCode) return 'next';
    return 'upcoming';
  };

  const nodeClusterMap = new Map(ROUTE_NODES.map((n) => [n.code, n.clusterId]));

  const mapCard = (
    <div
      className={`overflow-hidden rounded-3xl border border-[#0B3D3A]/15 bg-[#FFFEFA] shadow-[0_12px_32px_-8px_rgba(11,61,58,0.12)] ${
        showSectionHeader ? 'mt-6' : ''
      } ${className}`}
    >
      {/* Top Bar: Title + Clear Cluster-Coded Legend */}
      <div className="flex flex-col gap-3 border-b border-[#0B3D3A]/10 bg-[#FBF8F1]/80 px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-7">
        <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B3D3A]">
          <Compass className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
          <span>Tuyến hành trình 12 trạm · Tỉnh Ninh Bình</span>
        </div>

        <div
          aria-label="Chú giải màu cụm và trạng thái trạm"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#4A5B60]"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-[#145A56] bg-[#0B3D3A]"
            />
            <span>Cụm 1 (01–04)</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-[#E2B552] bg-[#C9962E]"
            />
            <span>Cụm 2 (05–08)</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-[#C9962E]"
              style={{
                background: 'linear-gradient(135deg, #0B3D3A 0%, #1D5C54 50%, #B58222 100%)',
              }}
            />
            <span>Cụm 3 (09–12)</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border-2 border-[#C9962E] bg-[#FBF8F1] ring-2 ring-[#C9962E]/25"
            />
            <span>Trạm kế tiếp</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-[#C8D0CE] bg-white"
            />
            <span>Chưa mở</span>
          </span>
        </div>
      </div>

      {/* Unified Continuous S-Curve Map Canvas (horizontally scrollable on narrow screens) */}
      <div className="overflow-x-auto px-3 py-5 sm:px-6 sm:py-7">
        <div className="relative mx-auto aspect-[1000/580] min-w-[740px] w-full">
          {/* Subtle Radial Map Atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_48%,rgba(220,239,234,0.38)_0%,rgba(251,248,241,0.22)_62%,transparent_100%)]"
          />

          {/* Cluster Labels Placed Directly Inside the Unified Map */}
          {CLUSTER_LABELS.map((cluster) => {
            const isDimmed = selectedCluster !== 'all' && selectedCluster !== cluster.id;
            return (
              <div
                key={cluster.id}
                style={{
                  left: cluster.left,
                  top: cluster.top,
                  ...(cluster.backgroundStyle ? { background: cluster.backgroundStyle } : {}),
                }}
                className={`pointer-events-none absolute z-10 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold tracking-wider uppercase shadow-2xs transition-all duration-300 ${
                  cluster.badgeClass
                } ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
              >
                {cluster.label}
              </div>
            );
          })}

          {/* Continuous Winding SVG Trail (01 -> 12) */}
          <svg
            viewBox="0 0 1000 580"
            className="relative z-0 h-full w-full select-none"
            role="img"
            aria-label="Sơ đồ tuyến đường liên tục nối 12 trạm di sản hóa học tỉnh Ninh Bình"
          >
            <defs>
              {ROUTE_SEGMENTS.map((segment) => {
                const fromCluster = nodeClusterMap.get(segment.fromCode) ?? 'cum-1';
                const toCluster = nodeClusterMap.get(segment.toCode) ?? 'cum-1';
                const fromColor =
                  fromCluster === 'cum-1'
                    ? '#0B3D3A'
                    : fromCluster === 'cum-2'
                      ? '#C9962E'
                      : '#1D5C54';
                const toColor =
                  toCluster === 'cum-1'
                    ? '#0B3D3A'
                    : toCluster === 'cum-2'
                      ? '#C9962E'
                      : '#B58222';

                return (
                  <linearGradient
                    key={`grad-${segment.fromCode}-${segment.toCode}`}
                    id={`route-grad-${segment.fromCode}-${segment.toCode}`}
                    gradientUnits="userSpaceOnUse"
                    x1={segment.x1}
                    y1={segment.y1}
                    x2={segment.x2}
                    y2={segment.y2}
                  >
                    <stop offset="0%" stopColor={fromColor} />
                    <stop offset="100%" stopColor={toColor} />
                  </linearGradient>
                );
              })}
            </defs>

            {ROUTE_SEGMENTS.map((segment) => {
              const fromOpened = isStationOpenedOrStamped(segment.fromCode);
              const toOpened = isStationOpenedOrStamped(segment.toCode);
              const fromCluster = nodeClusterMap.get(segment.fromCode) ?? 'cum-1';
              const toCluster = nodeClusterMap.get(segment.toCode) ?? 'cum-1';
              const toTheme = CLUSTER_THEMES[toCluster];

              const isReachedSegment = toOpened;
              const isLeadingNextSegment = !toOpened && (fromOpened || segment.toCode === nextCode);
              const isClusterFilterActive = selectedCluster !== 'all';
              const isSegmentInSelectedCluster =
                !isClusterFilterActive ||
                (fromCluster === selectedCluster && toCluster === selectedCluster);

              const hasCrossClusterTransition = fromCluster !== toCluster;
              const useGradientStroke =
                (hasCrossClusterTransition || toCluster === 'cum-3') &&
                (isReachedSegment || isLeadingNextSegment || (isClusterFilterActive && isSegmentInSelectedCluster));

              const activeStroke = useGradientStroke
                ? `url(#route-grad-${segment.fromCode}-${segment.toCode})`
                : toTheme.stroke;

              const isColored =
                isReachedSegment ||
                isLeadingNextSegment ||
                (isClusterFilterActive && isSegmentInSelectedCluster);

              return (
                <g
                  key={`${segment.fromCode}-${segment.toCode}`}
                  className="transition-opacity duration-300"
                  style={{ opacity: isSegmentInSelectedCluster ? 1 : 0.2 }}
                >
                  {/* Soft Glow Underlay for Reached/Active Cluster Trail */}
                  {isColored && (
                    <path
                      d={segment.d}
                      fill="none"
                      stroke={toTheme.glow}
                      strokeOpacity={isReachedSegment ? '0.16' : '0.12'}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Dashed Route Line */}
                  <path
                    d={segment.d}
                    fill="none"
                    stroke={isColored ? activeStroke : '#C5BFB0'}
                    strokeOpacity={
                      isReachedSegment ? '0.94' : isColored ? '0.72' : '0.55'
                    }
                    strokeWidth={isReachedSegment ? '4' : isColored ? '3.5' : '2.75'}
                    strokeDasharray={isReachedSegment ? '10 6' : '8 7'}
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive 12 Station Nodes Positioned Exactly Along the Curve */}
          {ROUTE_NODES.map((node) => {
            const status = getNodeStatus(node.code);
            const theme = CLUSTER_THEMES[node.clusterId];
            const leftPercent = `${(node.x / 1000) * 100}%`;
            const topPercent = `${(node.y / 580) * 100}%`;
            const isLeftLabel = node.labelPlacement === 'left';
            const isDimmed = selectedCluster !== 'all' && node.clusterId !== selectedCluster;

            const circleClass =
              status === 'completed'
                ? getCompletedCircleClasses(node.clusterId)
                : status === 'next'
                  ? getNextCircleClasses(node.clusterId)
                  : 'border-2 border-[#CBD5D1] bg-white text-[#4A5B60] shadow-sm group-hover:border-[#0B3D3A]/60 group-hover:text-[#0B3D3A]';

            const completedInlineStyle =
              status === 'completed' ? theme.badgeStyle : undefined;

            return (
              <a
                key={node.code}
                href={`#/tram/${node.code}`}
                style={{ left: leftPercent, top: topPercent }}
                aria-label={`Trạm ${node.code}: ${node.shortName}${
                  status === 'completed'
                    ? ' (Đã mở / Đã đóng dấu)'
                    : status === 'next'
                      ? ' (Trạm kế tiếp)'
                      : ' (Chưa mở)'
                }`}
                className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 focus-visible:outline-none ${
                  isDimmed ? 'opacity-35 hover:opacity-85' : 'opacity-100'
                }`}
              >
                <span
                  style={completedInlineStyle}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-all duration-200 ease-out group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-[#C9962E]/50 lg:h-12 lg:w-12 lg:text-base ${circleClass}`}
                >
                  {node.code}

                  {status === 'completed' && (
                    <span
                      aria-hidden="true"
                      className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full shadow-sm ${getCheckBadgeClasses(
                        node.clusterId
                      )}`}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                  )}
                </span>

                <span
                  className={`pointer-events-none absolute transition-colors duration-200 ${
                    isLeftLabel
                      ? 'top-1/2 right-full mr-3 w-[124px] -translate-y-1/2 text-right text-xs leading-snug lg:w-[138px] lg:text-[13px]'
                      : 'top-full left-1/2 mt-2 w-[144px] -translate-x-1/2 text-center text-xs leading-snug lg:w-[164px] lg:text-[13px]'
                  } ${
                    status === 'completed'
                      ? theme.labelActiveClass
                      : status === 'next'
                        ? 'font-bold text-[#8A6414]'
                        : 'font-semibold text-[#4A5B60] group-hover:text-[#0B3D3A]'
                  }`}
                >
                  {node.shortName}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="flex flex-col gap-2 border-t border-[#0B3D3A]/10 bg-[#FBF8F1]/80 px-5 py-3.5 text-xs font-semibold text-[#4A5B60] sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p>Chạm vào số trạm trên bản đồ để mở trực tiếp nội dung khám phá.</p>
        <p className="inline-flex items-center gap-1.5 font-semibold text-[#0B3D3A]">
          <Check className="h-3.5 w-3.5 shrink-0 text-[#C9962E]" aria-hidden="true" />
          <span>Tuyến đường đồng bộ tự động với Hộ chiếu</span>
        </p>
      </div>
    </div>
  );

  if (!showSectionHeader) {
    return mapCard;
  }

  return (
    <section
      aria-labelledby="ban-do-hanh-trinh-heading"
      className="mt-14 border-t border-[var(--line)] pt-12 sm:mt-16 sm:pt-14"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#C9962E] uppercase">
            LỘ TRÌNH DI SẢN 4.0
          </p>
          <h2
            id="ban-do-hanh-trinh-heading"
            className="mt-1.5 font-display text-[24px] md:text-[32px] font-bold text-[#0B3D3A]"
          >
            Bản đồ hành trình khoa học
          </h2>
        </div>

        <a
          href="#/ban-do"
          className="group inline-flex items-center gap-2 self-start rounded-xl border border-[#0B3D3A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9962E] hover:text-[#137A6F] sm:self-auto"
        >
          <span>Mở bản đồ toàn trang</span>
          <ArrowRight
            className="h-4 w-4 text-[#C9962E] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>

      {mapCard}
    </section>
  );
}
