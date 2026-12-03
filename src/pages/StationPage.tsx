import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  CircleDashed,
  Compass,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Leaf,
  Lightbulb,
  ListOrdered,
  MapPin,
  PlayCircle,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Table2,
  X,
  ZoomIn,
} from 'lucide-react';
import { CeramicSection2 } from '../components/CeramicSection2';
import { EcoFilterLab } from '../components/EcoFilterLab';
import { FlipCard3D } from '../components/FlipCard3D';
import { GreenSquadGameBox } from '../components/GreenSquadGameBox';
import { MatchingGameBox } from '../components/MatchingGameBox';
import { PhotosynthesisLab } from '../components/PhotosynthesisLab';
import { QrModal } from '../components/QrModal';
import { QuizBox } from '../components/QuizBox';
import { RevealSection } from '../components/RevealSection';
import { StarchIodineLab } from '../components/StarchIodineLab';
import { StationArtwork } from '../components/StationArtwork';
import { getClusterById, STATIONS } from '../data/stations';
import type { InfographicItem, Station, StationPassportRecord } from '../types/station';

interface StationPageProps {
  station: Station;
  record: StationPassportRecord;
  maxScorePerStation: number;
  stampThresholdScore: number;
  onRecordScore: (stationId: string, score: number) => void;
}

type VideoState =
  | { mode: 'hidden' }
  | { mode: 'placeholder' }
  | { mode: 'youtube'; embedUrl: string };

function resolveVideoState(videoUrl?: string): VideoState {
  if (!videoUrl || videoUrl.trim() === '') {
    return { mode: 'hidden' };
  }

  const trimmed = videoUrl.trim();

  // Google Drive file embed support
  const gdriveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (gdriveMatch && gdriveMatch[1]) {
    return {
      mode: 'youtube',
      embedUrl: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`,
    };
  }

  const patterns = [
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];

  for (const regex of patterns) {
    const match = regex.exec(trimmed);
    if (match && match[1]) {
      return {
        mode: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${match[1]}?cc_load_policy=0&iv_load_policy=3&rel=0&hl=en&cc_lang_pref=en`,
      };
    }
  }

  // Any non-empty placeholder string (e.g. "pending", "đang cập nhật", "TBD")
  return { mode: 'placeholder' };
}

interface ParsedFunFact {
  title: string;
  body: string;
}

function parseFunFact(raw: string): ParsedFunFact {
  const cleaned = raw.trim().replace(/^\d{1,2}\.\s*/, '');

  const questionDashMatch = cleaned.match(/^(.+?\?)\s+[—–]\s+([\s\S]+)$/);
  if (questionDashMatch) {
    return {
      title: questionDashMatch[1].trim(),
      body: questionDashMatch[2].trim(),
    };
  }

  const dashMatch = cleaned.match(/^(.+?)\s+[—–]\s+([\s\S]+)$/);
  if (dashMatch) {
    return {
      title: dashMatch[1].trim(),
      body: dashMatch[2].trim(),
    };
  }

  const questionMarkIdx = cleaned.indexOf('? ');
  if (questionMarkIdx !== -1) {
    return {
      title: cleaned.slice(0, questionMarkIdx + 1).trim(),
      body: cleaned.slice(questionMarkIdx + 2).trim(),
    };
  }

  const colonIdx = cleaned.indexOf(': ');
  if (colonIdx !== -1 && colonIdx <= 90) {
    return {
      title: cleaned.slice(0, colonIdx).trim(),
      body: cleaned.slice(colonIdx + 2).trim(),
    };
  }

  return {
    title: '',
    body: cleaned,
  };
}

export function StationPage({
  station,
  record,
  maxScorePerStation,
  stampThresholdScore,
  onRecordScore,
}: StationPageProps) {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<InfographicItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLightboxItem(null);
    setBrokenImages({});
  }, [station.id]);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxItem]);

  const cluster = getClusterById(station.clusterId);
  const currentIndex = STATIONS.findIndex((s) => s.id === station.id);
  const prevStation = currentIndex > 0 ? STATIONS[currentIndex - 1] : null;
  const nextStation =
    currentIndex >= 0 && currentIndex < STATIONS.length - 1
      ? STATIONS[currentIndex + 1]
      : null;

  const videoState = resolveVideoState(station.videoUrl);
  const hasInlineTopGallery =
    station.id === '06' ||
    station.id === '07' ||
    station.id === '11' ||
    station.id === '12';

  const introCard = (
    <div className="flex h-full flex-col rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)]/65 p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 border-b border-[#E3DAC3] pb-3 text-left font-sans text-sm font-bold tracking-wider text-[#0B3D3A] uppercase">
        <MapPin className="h-4 w-4 shrink-0 text-[var(--primary-600)]" aria-hidden="true" />
        <span>Giới thiệu trạm</span>
      </h3>
      <div className="space-y-3 text-left text-[15px] leading-relaxed text-[var(--ink-900)] md:text-justify md:text-base">
        {station.intro
          .split(/\n+/)
          .filter(Boolean)
          .map((paragraph, pIdx) => (
            <p key={`intro-p-${pIdx}`} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
      </div>
    </div>
  );

  const stemCard = (
    <div className="flex h-full flex-col rounded-[12px] border border-[var(--line)] bg-[var(--primary-100)]/50 p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 border-b border-[#E3DAC3] pb-3 text-left font-sans text-sm font-bold tracking-wider text-[#0B3D3A] uppercase">
        <Atom className="h-4 w-4 shrink-0 text-[var(--primary-600)]" aria-hidden="true" />
        <span>Giá trị giáo dục STEM</span>
      </h3>
      <div className="space-y-3 text-left text-[15px] leading-relaxed text-[var(--ink-900)] md:text-justify md:text-base">
        {station.stemValue
          .split(/\n+/)
          .filter(Boolean)
          .map((paragraph, pIdx) => (
            <p key={`stem-p-${pIdx}`} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
      </div>
    </div>
  );

  const discoveryBox = (
    <div className="mt-5 rounded-[14px] border border-[#C9962E]/60 bg-[#F6EBCB]/65 p-5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E] hover:shadow-[0_10px_24px_rgba(11,61,58,0.10)]">
      <p className="flex items-center gap-2 text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#8A6414] uppercase">
        <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Câu hỏi khám phá</span>
      </p>
      <p className="mt-1.5 text-left font-display text-base md:text-lg font-semibold leading-snug text-[var(--ink-900)]">
        {station.discoveryQuestion}
      </p>
    </div>
  );

  const galleryGrid =
    station.gallery && station.gallery.length > 0 ? (
      <div
        className={`grid grid-cols-1 items-stretch gap-4 ${
          station.id === '12' && station.gallery.length === 3
            ? 'md:grid-cols-3'
            : 'md:grid-cols-2'
        }`}
      >
        {station.gallery.map((item) => {
          const hasValidImage = Boolean(item.imageUrl) && !brokenImages[item.id];

          return (
            <figure
              key={item.id}
              className="flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#E3DAC3] bg-white p-4 shadow-[0_4px_14px_rgba(11,61,58,0.05)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_12px_28px_rgba(11,61,58,0.12)]"
            >
              {hasValidImage && item.imageUrl ? (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Phóng to ảnh ${item.title}`}
                  className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E3DAC3] bg-[#FBF8F1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
                >
                  <div className="h-[220px] w-full overflow-hidden rounded-t-xl bg-[#FBF8F1] md:h-[250px]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-[220px] w-full rounded-t-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] md:h-[250px]"
                    />
                  </div>
                  <span className="flex items-center justify-center gap-1.5 border-t border-[#E3DAC3] bg-[#FBF8F1] px-3 py-2 text-xs md:text-[13px] font-semibold text-[#0B3D3A] transition-colors duration-200 group-hover:bg-[#F3EDDD]">
                    <ZoomIn
                      className="h-4 w-4 shrink-0 text-[#C9962E]"
                      aria-hidden="true"
                    />
                    <span>Chạm vào ảnh để phóng to</span>
                  </span>
                </button>
              ) : (
                <div className="flex h-[257px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#CBBF9F] bg-[#FBF8F1] p-5 text-center md:h-[287px]">
                  <ImageIcon className="h-8 w-8 text-[#A99C7A]" aria-hidden="true" />
                  <p className="mt-2.5 text-sm font-semibold text-[#0B3D3A]">
                    Chưa tìm thấy tệp ảnh thực tế
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col pt-3.5">
                <figcaption className="text-left font-sans text-base font-bold leading-snug text-[#0B3D3A]">
                  {item.title}
                </figcaption>
                <p className="mt-1.5 text-left text-[15px] md:text-base leading-relaxed text-[#4A5B60]">
                  {item.caption}
                </p>
              </div>
            </figure>
          );
        })}
      </div>
    ) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 pb-28 sm:px-6 sm:py-8 lg:px-8 md:pb-16">
      {/* Top Action Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href="#/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-2 text-sm font-semibold text-[var(--primary-900)] transition-all duration-300 ease-out hover:border-[var(--primary-600)] hover:bg-[var(--surface-100)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang chủ</span>
        </a>
      </div>

      {/* HEADER: Cover Artwork, Cluster Badge, QR Code, Station Title, Tagline */}
      <header className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] shadow-heritage">
        <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden">
          <StationArtwork station={station} className="h-full w-full" />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B3D3A]/90 via-[#0B3D3A]/35 to-[#0B3D3A]/20"
          />

          <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
            <button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              title="Xem và tải mã QR trạm"
              aria-label={`Xem và tải mã QR trạm ${station.code}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C9962E]/40 bg-[#0B3D3A]/90 px-3 py-1.5 text-xs md:text-[13px] font-semibold tracking-wide text-[#FBF8F1] tabular-nums backdrop-blur-sm transition-all duration-200 hover:scale-[1.03] hover:border-[#C9962E] hover:bg-[#0B3D3A] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
            >
              <QrCode className="h-3.5 w-3.5 text-[#C9962E]" aria-hidden="true" />
              <span>QR {station.code}</span>
            </button>

            {record.stamped ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F4EA] px-3 py-1 text-xs md:text-[13px] font-semibold text-[#2E8B57]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Đã đóng dấu ({record.bestScore}/{maxScorePerStation}đ)</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#CBBF9F] bg-[#FBF8F1]/95 px-3 py-1 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
                <CircleDashed className="h-4 w-4 text-[#A99C7A]" aria-hidden="true" />
                <span>Chưa đóng dấu</span>
              </span>
            )}
          </div>

          <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            {cluster && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F1]/95 px-3 py-1 text-xs md:text-[13px] font-semibold tracking-wider uppercase"
                style={{ color: cluster.accentColor }}
              >
                <Atom className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {cluster.roman} · {cluster.name}
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs md:text-[13px] font-semibold text-[var(--primary-600)]">
            <span className="inline-flex items-center gap-1.5">
              <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{station.subtitle}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-600)]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{station.address}</span>
            </span>
          </div>

          <h1 className="mt-2 font-display text-[26px] md:text-4xl leading-tight font-bold text-[var(--ink-900)] text-balance">
            {station.title}
          </h1>

          <p className="mt-2.5 text-[15px] md:text-base leading-relaxed font-medium text-[var(--ink-600)]">
            “{station.tagline}”
          </p>
        </div>
      </header>

      <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
        {/* PHẦN 1 – Thẻ thông tin địa danh / sản vật */}
        <section
          aria-labelledby="phan-1-heading"
          className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
        >
          <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Phần 1 · Thẻ thông tin địa danh &amp; sản vật</span>
          </div>

          <h2
            id="phan-1-heading"
            className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
          >
            Câu chuyện di sản &amp; Giá trị giáo dục STEM
          </h2>

          {hasInlineTopGallery ? (
            <div className="mt-4 space-y-5">
              {introCard}

              {galleryGrid && (
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
                    <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {station.id === '07'
                        ? 'Hình ảnh minh họa Hạt gạo & Tinh bột quê hương'
                        : station.id === '11'
                          ? 'Hình ảnh minh họa Rừng nguyên sinh Cúc Phương'
                          : station.id === '12'
                            ? 'Hình ảnh minh họa Làng nghề gốm Bồ Bát'
                            : 'Hình ảnh quy trình sản xuất cói Kim Sơn'}
                    </span>
                  </div>
                  {galleryGrid}
                </div>
              )}

              {stemCard}
            </div>
          ) : (
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {introCard}
              {stemCard}
            </div>
          )}

          {discoveryBox}
        </section>

        {/* Thư viện ảnh quy trình & thực tế (dành cho các trạm khác nếu có) */}
        {!hasInlineTopGallery && galleryGrid && (
          <RevealSection
            ariaLabelledby="gallery-heading"
            className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
          >
            <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
              <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tư liệu hình ảnh thực tế</span>
            </div>

            <h2
              id="gallery-heading"
              className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
            >
              Quy trình &amp; sản phẩm tại {station.title}
            </h2>

            <div className="mt-4">{galleryGrid}</div>
          </RevealSection>
        )}

        {/* PHẦN 2 – Kiến thức hóa học đặc trưng */}
        <RevealSection
          ariaLabelledby="phan-2-heading"
          className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
        >
          <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>Phần 2 · Kiến thức hóa học đặc trưng</span>
          </div>

          <h2
            id="phan-2-heading"
            className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
          >
            Giải mã bản chất hóa học tại {station.title}
          </h2>

          {station.id === '12' ? (
            <CeramicSection2 />
          ) : station.knowledgeSections && station.knowledgeSections.length > 0 ? (
            <div className="mt-6 space-y-5">
              {station.knowledgeSections.map((block) => (
                <article
                  key={`knowledge-${block.code}`}
                  className="rounded-[14px] border border-[#E3DAC3] border-l-4 border-l-[#C9962E] bg-[#FBF8F1]/85 p-4 shadow-[0_4px_14px_rgba(11,61,58,0.05)] sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E3DAC3] pb-3 text-left">
                    <span className="inline-flex items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tabular-nums text-[#C9962E]">
                      {block.code}
                    </span>
                    <h3 className="text-left font-sans text-base md:text-lg font-bold leading-snug text-[#0B3D3A]">
                      {block.title}
                    </h3>
                  </div>

                  {block.paragraphs.length > 0 && (
                    <div className="mt-3.5 space-y-3 text-left text-[15px] leading-relaxed text-[#17262B] md:text-justify md:text-base">
                      {block.paragraphs.map((paragraph, pIdx) => (
                        <p key={`knowledge-${block.code}-p-${pIdx}`}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {/* Sơ đồ cấu tạo phân tử thẳng O=C=O riêng cho Trạm 11 – mục 2.1 */}
                  {station.id === '11' && block.code === '2.1' && (
                    <div className="mt-4 rounded-[12px] border border-[#E3DAC3] bg-white p-4 shadow-[0_4px_14px_rgba(11,61,58,0.04)] sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3DAC3] pb-2.5">
                        <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                          Sơ đồ cấu tạo phân tử Carbon dioxide (CO₂)
                        </p>
                        <span className="text-xs md:text-[13px] font-bold tabular-nums text-[#8A6414]">
                          Góc liên kết: 180°
                        </span>
                      </div>

                      <div className="mt-3 flex flex-col items-center">
                        <svg
                          viewBox="0 0 420 118"
                          role="img"
                          aria-label="Sơ đồ cấu tạo phân tử thẳng O bằng C bằng O với góc liên kết 180 độ"
                          className="h-auto w-full max-w-[360px]"
                        >
                          {/* Trục thẳng nét đứt minh họa 180 độ */}
                          <line
                            x1="44"
                            y1="48"
                            x2="376"
                            y2="48"
                            stroke="#CBBF9F"
                            strokeWidth="1.4"
                            strokeDasharray="4 4"
                          />

                          {/* Liên kết đôi trái C=O */}
                          <line x1="120" y1="42" x2="182" y2="42" stroke="#0B3D3A" strokeWidth="3.2" strokeLinecap="round" />
                          <line x1="120" y1="54" x2="182" y2="54" stroke="#0B3D3A" strokeWidth="3.2" strokeLinecap="round" />

                          {/* Liên kết đôi phải C=O */}
                          <line x1="238" y1="42" x2="300" y2="42" stroke="#0B3D3A" strokeWidth="3.2" strokeLinecap="round" />
                          <line x1="238" y1="54" x2="300" y2="54" stroke="#0B3D3A" strokeWidth="3.2" strokeLinecap="round" />

                          {/* Nguyên tử O trái */}
                          <circle cx="94" cy="48" r="26" fill="#FDF5E4" stroke="#C9962E" strokeWidth="2.4" />
                          <text
                            x="94"
                            y="55"
                            textAnchor="middle"
                            fill="#0B3D3A"
                            fontSize="20"
                            fontWeight="700"
                            fontFamily="monospace"
                          >
                            O
                          </text>

                          {/* Nguyên tử C giữa */}
                          <circle cx="210" cy="48" r="28" fill="#0B3D3A" stroke="#C9962E" strokeWidth="2.4" />
                          <text
                            x="210"
                            y="55"
                            textAnchor="middle"
                            fill="#FBF8F1"
                            fontSize="21"
                            fontWeight="700"
                            fontFamily="monospace"
                          >
                            C
                          </text>

                          {/* Nguyên tử O phải */}
                          <circle cx="326" cy="48" r="26" fill="#FDF5E4" stroke="#C9962E" strokeWidth="2.4" />
                          <text
                            x="326"
                            y="55"
                            textAnchor="middle"
                            fill="#0B3D3A"
                            fontSize="20"
                            fontWeight="700"
                            fontFamily="monospace"
                          >
                            O
                          </text>

                          {/* Cung đo góc 180 độ */}
                          <path
                            d="M 142 72 Q 210 96 278 72"
                            fill="none"
                            stroke="#137A6F"
                            strokeWidth="1.8"
                          />
                          <polygon points="142,72 150,70 148,78" fill="#137A6F" />
                          <polygon points="278,72 270,70 272,78" fill="#137A6F" />
                          <rect x="150" y="84" width="120" height="24" rx="6" fill="#EEF9F6" stroke="#137A6F" strokeWidth="1.2" />
                          <text
                            x="210"
                            y="100"
                            textAnchor="middle"
                            fill="#0B3D3A"
                            fontSize="12"
                            fontWeight="700"
                            fontFamily="sans-serif"
                          >
                            O=C=O · 180°
                          </text>
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Với Trạm 11 mục 2.2: hiển thị phương trình trọng tâm trước bảng vai trò */}
                  {station.id === '11' && block.code === '2.2' && block.reactionBox && (
                    <div className="mt-4 rounded-[14px] border border-[var(--primary-600)]/30 bg-[#0B3D3A] p-4 text-[#FBF8F1] sm:p-5">
                      <div className="space-y-4">
                        {block.reactionBox.items.map((item, iIdx) => (
                          <div
                            key={`rxn-top-${block.code}-${iIdx}`}
                            className={
                              iIdx > 0
                                ? 'border-t border-[#137A6F]/55 pt-3.5'
                                : ''
                            }
                          >
                            <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase">
                              {item.label}
                            </p>
                            <p className="mt-1.5 whitespace-pre-line break-words text-left font-mono text-base md:text-lg font-semibold leading-relaxed text-[#C9962E]">
                              {item.formula}
                            </p>
                          </div>
                        ))}
                      </div>

                      {block.reactionBox.note && (
                        <p className="mt-4 border-t border-[#137A6F]/55 pt-3 text-left text-xs md:text-[13px] leading-relaxed text-[#DCEFEA]">
                          {block.reactionBox.note}
                        </p>
                      )}
                    </div>
                  )}

                  {block.table &&
                    block.table.headers.length > 0 &&
                    block.table.rows.length > 0 && (
                      <div className="mt-4">
                        {block.table.title && (
                          <p className="mb-2 flex items-center gap-2 text-left text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                            <Table2 className="h-4 w-4 text-[#137A6F]" aria-hidden="true" />
                            <span>{block.table.title}</span>
                          </p>
                        )}
                        <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-white shadow-[0_4px_14px_rgba(11,61,58,0.05)]">
                          <div className="overflow-x-auto">
                            <table
                              className={`w-full border-collapse text-left text-sm md:text-[15px] ${
                                block.table.headers.length > 2 ? 'min-w-[520px]' : ''
                              }`}
                            >
                              <thead className="bg-[#0B3D3A] text-xs md:text-[13px] font-semibold tracking-wider text-[#FBF8F1] uppercase">
                                <tr>
                                  {block.table.headers.map((header, hIdx) => (
                                    <th
                                      key={`kth-${block.code}-${hIdx}`}
                                      scope="col"
                                      className={`border-b border-[#0B3D3A] px-4 py-3 ${
                                        hIdx === 0 && block.table?.headers.length === 2
                                          ? 'w-[34%] min-w-[135px]'
                                          : ''
                                      }`}
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[var(--line)] bg-white">
                                {block.table.rows.map((row, rIdx) => (
                                  <tr
                                    key={`krow-${block.code}-${rIdx}`}
                                    className="align-top transition-colors duration-200 even:bg-[#FBF8F1]/60 hover:bg-[#DCEFEA]/40"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={`kcell-${block.code}-${rIdx}-${cIdx}`}
                                        className={`px-4 py-3 leading-relaxed ${
                                          cIdx === 0
                                            ? 'font-semibold text-[#0B3D3A]'
                                            : 'text-[#17262B]'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}

                  {block.reactionBox &&
                    !(station.id === '11' && block.code === '2.2') && (
                    <div className="mt-4 rounded-[14px] border border-[var(--primary-600)]/30 bg-[#0B3D3A] p-4 text-[#FBF8F1] sm:p-5">
                      <div className="space-y-4">
                        {block.reactionBox.items.map((item, iIdx) => (
                          <div
                            key={`rxn-${block.code}-${iIdx}`}
                            className={
                              iIdx > 0
                                ? 'border-t border-[#137A6F]/55 pt-3.5'
                                : ''
                            }
                          >
                            <p className="text-left text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase">
                              {item.label}
                            </p>
                            <p className="mt-1.5 whitespace-pre-line break-words text-left font-mono text-base md:text-lg font-semibold leading-relaxed text-[#C9962E]">
                              {item.formula}
                            </p>
                          </div>
                        ))}
                      </div>

                      {block.reactionBox.note && (
                        <p className="mt-4 border-t border-[#137A6F]/55 pt-3 text-left text-xs md:text-[13px] leading-relaxed text-[#DCEFEA]">
                          {block.reactionBox.note}
                        </p>
                      )}
                    </div>
                  )}

                  {block.note && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#E3DAC3] bg-white p-3.5 text-left">
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#137A6F]"
                        aria-hidden="true"
                      />
                      <p className="text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
                        {block.note}
                      </p>
                    </div>
                  )}

                  {block.safetyNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#C9962E]/45 bg-[#FDF5E4] p-3.5 text-left">
                      <ShieldAlert
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6414]"
                        aria-hidden="true"
                      />
                      <p className="text-left text-[14px] leading-relaxed font-medium text-[#17262B] md:text-justify md:text-[15px]">
                        {block.safetyNote}
                      </p>
                    </div>
                  )}

                  {station.id === '10' && block.code === '2.4' && <EcoFilterLab />}
                  {station.id === '11' && block.code === '2.2' && <PhotosynthesisLab />}
                </article>
              ))}
            </div>
          ) : (
            <>
              {/* Bảng thông số / so sánh linh hoạt (bọc overflow-x-auto chống tràn mobile 360px) */}
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-900)] sm:text-base">
                  <Table2 className="h-4 w-4 text-[var(--primary-600)]" aria-hidden="true" />
                  <span>
                    {station.chemistryTable?.title || 'Bảng thông số & thành phần hóa học'}
                  </span>
                </h3>

                {station.chemistryTable &&
                station.chemistryTable.headers.length > 0 &&
                station.chemistryTable.rows.length > 0 ? (
                  <div className="mt-3 overflow-hidden rounded-[12px] border border-[var(--line)] bg-white shadow-[0_4px_14px_rgba(11,61,58,0.05)]">
                    <div className="overflow-x-auto">
                      <table
                        className={`w-full border-collapse text-left text-sm md:text-[15px] ${
                          station.chemistryTable.headers.length > 2 ? 'min-w-[520px]' : ''
                        }`}
                      >
                        <thead className="bg-[#0B3D3A] text-xs md:text-[13px] font-semibold tracking-wider text-[#FBF8F1] uppercase">
                          <tr>
                            {station.chemistryTable.headers.map((header, hIdx) => (
                              <th
                                key={`th-${hIdx}`}
                                scope="col"
                                className={`border-b border-[#0B3D3A] px-4 py-3.5 ${
                                  hIdx === 0 && station.chemistryTable?.headers.length === 2
                                    ? 'w-[34%] min-w-[135px]'
                                    : ''
                                }`}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--line)] bg-white">
                          {station.chemistryTable.rows.map((row, rIdx) => (
                            <tr
                              key={`row-${rIdx}`}
                              className="align-top transition-colors duration-200 even:bg-[#FBF8F1]/60 hover:bg-[#DCEFEA]/40"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={`cell-${rIdx}-${cIdx}`}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#0B3D3A]'
                                      : 'text-[#17262B]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 rounded-[12px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/55 p-4 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                    Bảng thông số &amp; so sánh hóa học của trạm QR {station.code} sẽ hiển thị tại đây khi dữ liệu chuyên môn được nạp.
                  </div>
                )}
              </div>

              {/* Hộp phương trình hóa học nổi bật */}
              <div className="mt-7">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-900)] sm:text-base">
                  <Atom className="h-4 w-4 text-[var(--accent-700)]" aria-hidden="true" />
                  <span>Phương trình hóa học trọng tâm</span>
                </h3>

                {station.equations.length > 0 ? (
                  <div className="mt-3 space-y-3">
                    {station.equations.map((eq) => (
                      <div
                        key={eq.id}
                        className="rounded-[14px] border border-[var(--primary-600)]/30 bg-[#0B3D3A] p-4 text-[#FBF8F1] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_12px_28px_rgba(11,61,58,0.18)] sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs md:text-[13px] font-semibold tracking-wider text-[#F6EBCB] uppercase">
                            {eq.title}
                          </p>
                          {eq.condition && (
                            <span className="text-xs md:text-[13px] font-semibold text-[#DCEFEA]">
                              Điều kiện: {eq.condition}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 overflow-x-auto font-mono text-lg md:text-xl font-semibold whitespace-nowrap text-[#C9962E]">
                          {eq.equation}
                        </p>
                        <p className="mt-2 text-[15px] md:text-base leading-relaxed text-[#DCEFEA]">
                          {eq.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 rounded-[12px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/55 p-4 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                    Phương trình hóa học đặc trưng của trạm QR {station.code} đang sẵn sàng cập nhật.
                  </div>
                )}
              </div>
            </>
          )}

          {/* Các bước quy trình (nếu có) */}
          {station.processSteps.length > 0 && (
            <div className="mt-7">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-900)] sm:text-base">
                <ListOrdered className="h-4 w-4 text-[var(--primary-600)]" aria-hidden="true" />
                <span>Quy trình chuyển hóa &amp; thực hành</span>
              </h3>

              <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {station.processSteps.map((stepItem) => (
                  <li
                    key={stepItem.step}
                    className="rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)]/70 p-4"
                  >
                    <p className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)] uppercase">
                      Bước {String(stepItem.step).padStart(2, '0')}
                    </p>
                    <h4 className="mt-1 font-display text-base font-bold text-[var(--ink-900)]">
                      {stepItem.title}
                    </h4>
                    <p className="mt-1 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                      {stepItem.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Khung ảnh Infographic / Sơ đồ tư duy (nếu trạm có) */}
          {station.infographics.length > 0 && (
            <div className="mt-7">
              <h3 className="flex items-center gap-2 text-left text-sm font-bold text-[var(--ink-900)] sm:text-base">
                <ImageIcon className="h-4 w-4 text-[var(--primary-600)]" aria-hidden="true" />
                <span>Infographic &amp; Sơ đồ tư duy</span>
              </h3>

              <div className="mt-3 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
                {station.infographics.map((item) => {
                  const hasValidImage = Boolean(item.imageUrl) && !brokenImages[item.id];

                  return (
                    <figure
                      key={item.id}
                      className="flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#E3DAC3] bg-white p-4 shadow-[0_4px_14px_rgba(11,61,58,0.05)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9962E]/70 hover:shadow-[0_12px_28px_rgba(11,61,58,0.12)]"
                    >
                      {hasValidImage && item.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          aria-label={`Phóng to ảnh ${item.title}`}
                          className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E3DAC3] bg-[#FBF8F1] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
                        >
                          <div className="flex w-full items-center justify-center overflow-hidden rounded-t-xl bg-[#FBF8F1] p-2 md:h-[260px]">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                              }
                              className="max-h-[260px] max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02] md:max-h-full"
                            />
                          </div>
                          <span className="flex items-center justify-center gap-1.5 border-t border-[#E3DAC3] bg-[#FBF8F1] px-3 py-2 text-xs md:text-[13px] font-semibold text-[#0B3D3A] transition-colors duration-200 group-hover:bg-[#F3EDDD]">
                            <ZoomIn
                              className="h-4 w-4 shrink-0 text-[#C9962E]"
                              aria-hidden="true"
                            />
                            <span>Chạm vào ảnh để phóng to</span>
                          </span>
                        </button>
                      ) : (
                        <div className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#CBBF9F] bg-[#FBF8F1] p-5 text-center md:h-[297px]">
                          <ImageIcon
                            className="h-8 w-8 text-[#A99C7A]"
                            aria-hidden="true"
                          />
                          <p className="mt-2.5 text-sm font-semibold text-[#0B3D3A]">
                            Chưa tìm thấy tệp ảnh Infographic
                          </p>
                          <p className="mt-1 text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
                            Vui lòng chép ảnh vào thư mục{' '}
                            <code className="rounded bg-[#F3EDDD] px-1.5 py-0.5 font-mono text-[#0B3D3A]">
                              public{item.imageUrl || '/images/'}
                            </code>{' '}
                            để hiển thị và phóng to.
                          </p>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col pt-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <figcaption className="text-left font-sans text-base font-bold leading-snug text-[#0B3D3A]">
                            {item.title}
                          </figcaption>
                          {item.metricValue && (
                            <span className="shrink-0 text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
                              {item.metricLabel ? `${item.metricLabel}: ` : ''}
                              {item.metricValue}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-left text-[15px] md:text-base leading-relaxed text-[#4A5B60]">
                          {item.caption}
                        </p>
                      </div>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}
        </RevealSection>

        {/* PHẦN 3 – Thử thách đóng dấu trạm QR 09 (gộp riêng cho Trạm 09 ngay sau Phần 2) */}
        {station.id === '09' && station.matchingGame && (
          <MatchingGameBox
            stationId={station.id}
            stationCode={station.code}
            stationTitle={station.title}
            config={station.matchingGame}
            stamped={record.stamped}
            maxScorePerStation={maxScorePerStation}
            onPass={onRecordScore}
            sectionLabel="Phần 3 · Thử thách đóng dấu trạm QR 09"
          />
        )}

        {/* PHẦN 3 – CHEM-FLIP (hiển thị ngay sau Phần 2 riêng cho Trạm 11 và Trạm 12) */}
        {(station.id === '11' || station.id === '12') && (
          <RevealSection ariaLabelledby="phan-3-flip-heading" className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Phần 3 · CHEM-FLIP</span>
              </div>
              <h2
                id="phan-3-flip-heading"
                className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
              >
                {station.id === '12'
                  ? 'Ba thẻ ghi nhớ có hiệu ứng lật 3D'
                  : 'Ba thẻ ghi nhớ – Lật 3D'}
              </h2>
              <p className="mt-1 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                Chạm hoặc nhấn vào từng thẻ để xoay 180° quanh trục đứng và xem phần giải mã hóa học.
              </p>
            </div>

            <FlipCard3D flashcards={station.flashcards} stationCode={station.code} />
          </RevealSection>
        )}

        {/* PHẦN 3 – Video trải nghiệm (CÓ ĐIỀU KIỆN hoặc Kịch bản video) */}
        {(videoState.mode !== 'hidden' ||
          (station.videoScript && station.videoScript.length > 0)) && (
          <RevealSection
            ariaLabelledby="phan-3-heading"
            className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
          >
            <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {videoState.mode === 'hidden'
                  ? 'Phần 3 · Kịch bản Video trải nghiệm thực tế'
                  : 'Phần 3 · Video trải nghiệm thực tế'}
              </span>
            </div>

            <h2
              id="phan-3-heading"
              className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
            >
              Góc nhìn di sản {station.title}
            </h2>

            {videoState.mode === 'youtube' ? (
              <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-[12px] border border-[var(--line)] bg-[#0B3D3A]">
                <iframe
                  src={videoState.embedUrl}
                  title={`Video trải nghiệm ${station.title}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
                {!videoState.embedUrl.includes('drive.google.com') && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[60px] z-10 pointer-events-auto bg-transparent"
                  />
                )}
              </div>
            ) : station.videoScript && station.videoScript.length > 0 ? (
              <div className="mt-4 space-y-3">
                <p className="text-left text-[15px] leading-relaxed text-[var(--ink-600)] md:text-justify md:text-base">
                  Video thực địa tại {station.title} đang được hoàn thiện. Dưới đây là kịch bản 3 phân đoạn trọng tâm:
                </p>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {station.videoScript.map((scene) => (
                    <div
                      key={`scene-${scene.timestamp}`}
                      className="flex flex-col rounded-[12px] border border-[#E3DAC3] border-l-4 border-l-[#C9962E] bg-[#FBF8F1] p-4"
                    >
                      <span className="inline-flex w-fit items-center rounded-[8px] bg-[#0B3D3A] px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#C9962E]">
                        {scene.timestamp}
                      </span>
                      <h3 className="mt-2 text-left font-sans text-base font-bold text-[#0B3D3A]">
                        {scene.title}
                      </h3>
                      <p className="mt-1.5 text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
                        {scene.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4 flex aspect-video w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)] p-6 text-center">
                <PlayCircle className="h-10 w-10 text-[#A99C7A]" aria-hidden="true" />
                <p className="mt-2 font-display text-base font-bold text-[var(--ink-900)]">
                  Video trải nghiệm đang cập nhật
                </p>
                <p className="mt-1 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                  Tư liệu video thực địa tại {station.title} đang được biên tập và bổ sung.
                </p>
              </div>
            )}
          </RevealSection>
        )}

        {/* PHẦN 4 – CHEM-FLIP (ẩn riêng cho Trạm 09, Trạm 11 và Trạm 12 vì Trạm 11–12 hiển thị ở Phần 3) */}
        {station.id !== '09' && station.id !== '11' && station.id !== '12' && (
          <RevealSection ariaLabelledby="phan-4-heading" className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Phần 4 · CHEM-FLIP</span>
              </div>
              <h2
                id="phan-4-heading"
                className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
              >
                3 Thẻ ghi nhớ lật 3D
              </h2>
              <p className="mt-1 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
                Chạm hoặc nhấn Enter vào từng thẻ để lật xem phần giải mã hóa học.
              </p>
            </div>

            <FlipCard3D flashcards={station.flashcards} stationCode={station.code} />
          </RevealSection>
        )}

        {/* PHẦN 5 – CHEM-QUIZ hoặc Trò chơi nhập vai Biệt đội xanh (ẩn riêng cho Trạm 09) */}
        {station.id !== '09' && (
          <RevealSection ariaLabelledby="phan-5-heading" className="space-y-4">
            {station.greenSquadGame ? (
              <>
                <div>
                  <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Phần 5 · Thử thách đóng dấu trạm QR {station.code}</span>
                  </div>
                  <h2
                    id="phan-5-heading"
                    className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
                  >
                    {station.greenSquadGame.title}
                  </h2>
                  <p className="mt-1 text-left text-[15px] md:text-base leading-relaxed text-[var(--ink-600)] md:text-justify">
                    {station.greenSquadGame.description}
                  </p>
                </div>

                <GreenSquadGameBox
                  stationId={station.id}
                  stationCode={station.code}
                  stationTitle={station.title}
                  config={station.greenSquadGame}
                  bestScore={record.bestScore}
                  stamped={record.stamped}
                  maxScorePerStation={maxScorePerStation}
                  onPass={onRecordScore}
                />
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {station.id === '11'
                        ? 'Phần 4 · Thử thách đóng dấu trạm QR 11'
                        : station.id === '12'
                          ? 'Phần 4 · Thử thách đóng dấu trạm QR 12'
                          : 'Phần 5 · CHEM-QUIZ'}
                    </span>
                  </div>
                  <h2
                    id="phan-5-heading"
                    className="mt-1 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
                  >
                    {station.id === '11'
                      ? 'Trò chơi – Giải mã lá phổi xanh'
                      : station.id === '12'
                        ? 'Trò chơi – Nghệ nhân hóa học tài ba'
                        : `Thử thách đóng dấu trạm QR ${station.code}`}
                  </h2>
                  <p className="mt-1 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)] text-left md:text-justify">
                    {station.id === '11'
                      ? 'Hoàn thành đúng 3/3 câu hỏi (30/30 điểm) để mở khóa dấu xác thực “QR 11 – Người bảo vệ lá phổi xanh”.'
                      : station.id === '12'
                        ? 'Vượt qua ba thử thách: chọn đất, nung gốm, tạo men. Mỗi câu có bốn phương án, phản hồi ngay sau lựa chọn.'
                        : 'Hoàn thành 3 câu hỏi (đạt từ 2/3 câu đúng · ≥ 60%) để mở khóa dấu xác thực Hộ chiếu.'}
                  </p>
                </div>

                <QuizBox
                  stationId={station.id}
                  stationCode={station.code}
                  stationTitle={station.title}
                  quiz={station.quiz}
                  bestScore={record.bestScore}
                  stamped={record.stamped}
                  maxScorePerStation={maxScorePerStation}
                  stampThresholdScore={stampThresholdScore}
                  onPass={onRecordScore}
                  stampLabel={
                    station.id === '11'
                      ? 'QR 11 – Người bảo vệ lá phổi xanh'
                      : station.id === '12'
                        ? 'QR 12 – Nghệ nhân hóa học tài ba'
                        : undefined
                  }
                  retryLabel={
                    station.id === '11' || station.id === '12' ? 'Chơi lại' : 'Làm lại'
                  }
                  requirePerfect={station.id === '11' || station.id === '12'}
                  passHeadline={
                    station.id === '12'
                      ? 'Chúc mừng bạn đã về đích trạm cuối 12/12 – Gốm Bồ Bát!'
                      : undefined
                  }
                  passDescription={
                    station.id === '12'
                      ? 'Bạn đã hoàn thành xuất sắc 3 thử thách (chọn đất, nung gốm, tạo men) và mở khóa dấu “QR 12 – Nghệ nhân hóa học tài ba”. Điểm cao nhất đã được ghi nhận vào Hộ chiếu (không cộng trùng khi chơi lại).'
                      : undefined
                  }
                />
              </>
            )}
          </RevealSection>
        )}

        {/* Trò chơi tương tác ghép cột 2 vế (hiển thị cho các trạm khác nếu có matchingGame) */}
        {station.id !== '09' && station.matchingGame && (
          <MatchingGameBox
            stationId={station.id}
            stationCode={station.code}
            stationTitle={station.title}
            config={station.matchingGame}
            stamped={record.stamped}
            maxScorePerStation={maxScorePerStation}
            onPass={onRecordScore}
          />
        )}

        {/* PHẦN 6 (hoặc PHẦN 4 trên Trạm 09) – Góc mở rộng "Bạn có biết?" */}
        <RevealSection
          ariaLabelledby="phan-6-heading"
          className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-100)] p-5 sm:p-7"
        >
          <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--accent-700)] uppercase">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>
              {station.id === '09'
                ? 'Phần 4 · Góc mở rộng'
                : station.id === '11' || station.id === '12'
                  ? 'Phần 5 · Góc mở rộng'
                  : 'Phần 6 · Góc mở rộng'}
            </span>
          </div>

          <h2
            id="phan-6-heading"
            className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
          >
            Bạn có biết?
          </h2>

          {station.funFacts.length > 0 ? (
            <div
              className={`mt-4 grid grid-cols-1 items-stretch gap-4 ${
                station.funFacts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {station.funFacts.map((fact, idx) => {
                const { title, body } = parseFunFact(fact);
                const isLastOddItem =
                  station.id === '10' &&
                  station.funFacts.length === 5 &&
                  idx === 4;

                return (
                  <article
                    key={`${station.id}-fact-${idx}`}
                    className={`flex h-full flex-col rounded-[12px] border border-[#E3DAC3] border-l-4 border-l-[#C9962E] bg-[#FFFFFF] p-4 shadow-[0_4px_14px_rgba(11,61,58,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C9962E]/70 hover:border-l-[#C9962E] hover:shadow-[0_12px_28px_rgba(11,61,58,0.12)] sm:p-5 ${
                      isLastOddItem ? 'md:col-span-2' : ''
                    }`}
                  >
                    <p className="text-left text-xs md:text-[13px] font-semibold tabular-nums text-[var(--primary-600)]">
                      Sự thật #{String(idx + 1).padStart(2, '0')}
                    </p>
                    {title && (
                      <h3 className="mt-1.5 text-left font-sans text-[15px] md:text-base font-semibold leading-snug text-[#0B3D3A]">
                        {title}
                      </h3>
                    )}
                    <p
                      className={`${
                        title ? 'mt-2' : 'mt-1.5'
                      } text-left text-[15px] leading-relaxed text-[#4A5B60] md:text-justify md:text-base`}
                    >
                      {body}
                    </p>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-3 rounded-[12px] border border-dashed border-[#CBBF9F] bg-[var(--surface-50)]/70 p-4 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)]">
              Các mẩu kiến thức thú vị “Bạn có biết?” về {station.title} sẽ được bổ sung trong bước nạp dữ liệu chi tiết.
            </div>
          )}
        </RevealSection>

        {/* Thí nghiệm tương tác (CHỈ hiển thị cho Trạm 07 – Hạt gạo quê hương) */}
        {station.id === '07' && <StarchIodineLab />}

        {/* Banner thông điệp kết trạm (hiển thị cho Trạm 10, Trạm 11 và Trạm 12) */}
        {(station.id === '10' || station.id === '11' || station.id === '12') &&
          station.closingMessage && (
            <RevealSection
              ariaLabelledby={`station-${station.id}-closing-message`}
              className="overflow-hidden rounded-[16px] border-2 border-[#C9962E]/75 bg-[#0B3D3A] p-6 text-[#FBF8F1] shadow-heritage sm:p-8"
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9962E]/60 bg-[#137A6F]/55 text-[#C9962E]">
                  {station.id === '12' ? (
                    <Sparkles className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Leaf className="h-6 w-6" aria-hidden="true" />
                  )}
                </div>

                <div className="space-y-1.5 text-left">
                  <p className="text-xs md:text-[13px] font-semibold tracking-wider text-[#C9962E] uppercase">
                    Trạm QR {station.code} · {station.title}
                  </p>
                  <p
                    id={`station-${station.id}-closing-message`}
                    className="font-display text-lg md:text-2xl font-bold leading-snug text-[#FBF8F1] text-left md:text-justify"
                  >
                    {station.closingMessage}
                  </p>
                </div>
              </div>
            </RevealSection>
          )}

        {/* Bottom Station Navigation */}
        <nav
          aria-label="Điều hướng giữa các trạm"
          className="grid grid-cols-1 gap-3 border-t border-[var(--line)] pt-6 sm:grid-cols-2"
        >
          {prevStation ? (
            <a
              href={`#/tram/${prevStation.code}`}
              className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-4 py-3 text-left transition-all duration-300 ease-out hover:border-[var(--primary-600)] hover:bg-[var(--surface-100)] active:scale-[0.98]"
            >
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary-900)]">
                <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-x-1" aria-hidden="true" />
                <span>Trạm trước</span>
              </span>
              <span className="truncate text-xs md:text-[13px] font-semibold text-[var(--ink-600)]">
                QR {prevStation.code} · {prevStation.title}
              </span>
            </a>
          ) : (
            <div
              aria-disabled="true"
              className="flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/40 px-4 py-3 text-xs md:text-[13px] font-semibold text-[#A99C7A]"
            >
              <span>← Trạm trước</span>
              <span>Đang ở trạm đầu tiên</span>
            </div>
          )}

          {nextStation ? (
            <a
              href={`#/tram/${nextStation.code}`}
              className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] bg-[var(--primary-900)] px-4 py-3 text-left text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98]"
            >
              <span className="truncate text-xs md:text-[13px] font-semibold text-[#DCEFEA]">
                QR {nextStation.code} · {nextStation.title}
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold">
                <span>Trạm tiếp theo</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#C9962E] transition-transform duration-300 ease-out group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ) : (
            <a
              href="#/ho-chieu"
              className="group flex min-h-[52px] items-center justify-between gap-3 rounded-[12px] bg-[#C9962E] px-4 py-3 text-left text-[#0B3D3A] transition-all duration-300 ease-out hover:bg-[#d8a53d] active:scale-[0.98]"
            >
              <span className="text-xs md:text-[13px] font-semibold">Đã tới trạm cuối hành trình</span>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold">
                <span>Xem Hộ chiếu</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          )}
        </nav>
      </div>

      <QrModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        stationCode={station.code}
        stationTitle={station.title}
        stationAddress={station.address}
        clusterLabel={cluster ? `${cluster.roman} · ${cluster.name}` : undefined}
      />

      {/* Lightbox phóng to ảnh Infographic toàn màn hình */}
      {lightboxItem && lightboxItem.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Phóng to ${lightboxItem.title}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B3D3A]/92 p-3 backdrop-blur-sm sm:p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Đóng ảnh phóng to"
            className="fixed top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FBF8F1]/30 bg-[#0B3D3A] text-[#FBF8F1] shadow-lg transition-all duration-200 hover:border-[#C9962E] hover:bg-[#137A6F] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-page-enter flex max-h-full w-full max-w-5xl flex-col items-center"
          >
            <div className="overflow-auto rounded-[16px] border border-[#E3DAC3]/40 bg-white p-1.5 shadow-2xl sm:p-2">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-h-[80vh] w-auto max-w-full rounded-[12px] object-contain"
              />
            </div>

            <div className="mt-3 max-w-3xl text-center">
              <p className="font-sans text-base md:text-lg font-semibold text-[#FBF8F1]">
                {lightboxItem.title}
              </p>
              <p className="mt-1 text-xs md:text-[13px] font-medium text-[#DCEFEA]">
                Nhấn nút × hoặc chạm ra vùng tối bên ngoài để đóng
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
