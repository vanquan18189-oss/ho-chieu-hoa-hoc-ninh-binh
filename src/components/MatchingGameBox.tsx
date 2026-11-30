import { type DragEvent, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeftRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  GripVertical,
  HelpCircle,
  RotateCcw,
  Stamp,
  XCircle,
} from 'lucide-react';
import type { MatchingGameConfig } from '../types/station';
import { RevealSection } from './RevealSection';

interface MatchingGameBoxProps {
  stationId: string;
  stationCode: string;
  stationTitle: string;
  config: MatchingGameConfig;
  stamped: boolean;
  maxScorePerStation: number;
  onPass: (stationId: string, score: number) => void;
  sectionLabel?: string;
}

interface WrongAttemptFeedback {
  pairId: string;
  pairLeft: string;
  optionLabel: string;
  hint?: string;
}

interface PairColorTheme {
  cardClass: string;
  badgeClass: string;
  dividerClass: string;
  accentTextClass: string;
  pairLabel: string;
}

const PAIR_COLOR_THEMES: PairColorTheme[] = [
  {
    cardClass: 'border-emerald-500 bg-emerald-50',
    badgeClass: 'border-emerald-300 bg-emerald-100 text-emerald-800',
    dividerClass: 'border-emerald-200',
    accentTextClass: 'text-emerald-800',
    pairLabel: 'Cặp 1',
  },
  {
    cardClass: 'border-amber-500 bg-amber-50',
    badgeClass: 'border-amber-300 bg-amber-100 text-amber-800',
    dividerClass: 'border-amber-200',
    accentTextClass: 'text-amber-800',
    pairLabel: 'Cặp 2',
  },
  {
    cardClass: 'border-sky-500 bg-sky-50',
    badgeClass: 'border-sky-300 bg-sky-100 text-sky-800',
    dividerClass: 'border-sky-200',
    accentTextClass: 'text-sky-800',
    pairLabel: 'Cặp 3',
  },
];

const CONFETTI_COLORS = ['#C9962E', '#E2B857', '#137A6F'];

export function MatchingGameBox({
  stationId,
  stationCode,
  stationTitle,
  config,
  stamped,
  maxScorePerStation,
  onPass,
  sectionLabel,
}: MatchingGameBoxProps) {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [wrongAttempt, setWrongAttempt] = useState<WrongAttemptFeedback | null>(null);
  const [dragOverLeftId, setDragOverLeftId] = useState<string | null>(null);
  const [dragOverRightId, setDragOverRightId] = useState<string | null>(null);
  const [justStamped, setJustStamped] = useState(false);

  const completedRef = useRef(false);
  const confettiTimersRef = useRef<number[]>([]);

  const clearConfettiTimers = () => {
    confettiTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    confettiTimersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearConfettiTimers();
      try {
        confetti.reset();
      } catch {
        // Ignore in restricted environments
      }
    };
  }, []);

  useEffect(() => {
    clearConfettiTimers();
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatches({});
    setWrongAttempt(null);
    setDragOverLeftId(null);
    setDragOverRightId(null);
    setJustStamped(false);
    completedRef.current = false;
  }, [stationId]);

  const totalPairs = config.pairs.length;
  const matchedCount = Object.keys(matches).length;
  const isCompleted = matchedCount === totalPairs && totalPairs > 0;

  const usedRightToPairMap = new Map<string, string>();
  Object.entries(matches).forEach(([pairId, optionId]) => {
    usedRightToPairMap.set(optionId, pairId);
  });

  const getOptionById = (optionId: string) =>
    config.options.find((opt) => opt.id === optionId);

  const getPairById = (pairId: string) =>
    config.pairs.find((pair) => pair.id === pairId);

  const triggerStampCelebration = () => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    try {
      clearConfettiTimers();
      const burstA = window.setTimeout(() => {
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { x: 0.25, y: 0.65 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      }, 80);

      const burstB = window.setTimeout(() => {
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { x: 0.75, y: 0.65 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      }, 220);

      confettiTimersRef.current.push(burstA, burstB);
    } catch {
      // Ignore confetti issues in restricted sandboxes
    }
  };

  const attemptPair = (pairId: string, optionId: string) => {
    if (matches[pairId] || usedRightToPairMap.has(optionId)) return;

    const pair = getPairById(pairId);
    const option = getOptionById(optionId);
    if (!pair || !option) return;

    setSelectedLeftId(null);
    setSelectedRightId(null);
    setDragOverLeftId(null);
    setDragOverRightId(null);

    if (pair.rightId === option.id) {
      const nextMatches = { ...matches, [pair.id]: option.id };
      setMatches(nextMatches);
      setWrongAttempt(null);

      if (
        Object.keys(nextMatches).length === totalPairs &&
        !completedRef.current
      ) {
        completedRef.current = true;
        setJustStamped(true);
        onPass(stationId, maxScorePerStation);
        triggerStampCelebration();
      }
    } else {
      setWrongAttempt({
        pairId: pair.id,
        pairLeft: pair.left,
        optionLabel: option.label,
        hint: pair.hint,
      });
    }
  };

  const handleSelectLeft = (pairId: string) => {
    if (matches[pairId]) return;

    if (selectedRightId) {
      if (usedRightToPairMap.has(selectedRightId)) {
        setSelectedRightId(null);
        setSelectedLeftId(pairId);
        return;
      }
      attemptPair(pairId, selectedRightId);
      return;
    }

    setWrongAttempt(null);
    setSelectedLeftId((prev) => (prev === pairId ? null : pairId));
  };

  const handleSelectRight = (optionId: string) => {
    if (usedRightToPairMap.has(optionId)) return;

    if (selectedLeftId) {
      if (matches[selectedLeftId]) {
        setSelectedLeftId(null);
        setSelectedRightId(optionId);
        return;
      }
      attemptPair(selectedLeftId, optionId);
      return;
    }

    setWrongAttempt(null);
    setSelectedRightId((prev) => (prev === optionId ? null : optionId));
  };

  const handleDragStart = (
    event: DragEvent<HTMLElement>,
    side: 'left' | 'right',
    id: string
  ) => {
    event.dataTransfer.setData('application/json', JSON.stringify({ side, id }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const parseDragPayload = (
    event: DragEvent<HTMLElement>
  ): { side: 'left' | 'right'; id: string } | null => {
    try {
      const raw = event.dataTransfer.getData('application/json');
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { side?: string; id?: string };
      if (
        (parsed.side === 'left' || parsed.side === 'right') &&
        typeof parsed.id === 'string'
      ) {
        return { side: parsed.side, id: parsed.id };
      }
      return null;
    } catch {
      return null;
    }
  };

  const handleDropOnLeft = (event: DragEvent<HTMLElement>, pairId: string) => {
    event.preventDefault();
    setDragOverLeftId(null);
    if (matches[pairId]) return;

    const payload = parseDragPayload(event);
    if (payload && payload.side === 'right') {
      attemptPair(pairId, payload.id);
    }
  };

  const handleDropOnRight = (event: DragEvent<HTMLElement>, optionId: string) => {
    event.preventDefault();
    setDragOverRightId(null);
    if (usedRightToPairMap.has(optionId)) return;

    const payload = parseDragPayload(event);
    if (payload && payload.side === 'left') {
      attemptPair(payload.id, optionId);
    }
  };

  const handleReset = () => {
    clearConfettiTimers();
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatches({});
    setWrongAttempt(null);
    setDragOverLeftId(null);
    setDragOverRightId(null);
    setJustStamped(false);
    completedRef.current = false;
  };

  const activeSelectionHint = selectedLeftId
    ? `Đang chọn "${getPairById(selectedLeftId)?.left ?? ''}" — hãy chọn mục tương ứng ở Cột B.`
    : selectedRightId
      ? `Đang chọn "${getOptionById(selectedRightId)?.label ?? ''}" — hãy chọn mục tương ứng ở Cột A.`
      : isCompleted
        ? `Hoàn thành 3/3 cặp đúng! Dấu xác thực Trạm QR ${stationCode} đã được mở khóa.`
        : 'Chọn 1 mục ở Cột A rồi chọn mục tương ứng ở Cột B (hoặc kéo thả để ghép cặp).';

  return (
    <RevealSection
      ariaLabelledby="matching-game-heading"
      className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase">
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {sectionLabel || `Phần 3 · Thử thách đóng dấu trạm QR ${stationCode}`}
            </span>
          </div>
          <h2
            id="matching-game-heading"
            className="mt-1.5 font-display text-[22px] md:text-[28px] font-bold text-[var(--ink-900)]"
          >
            {config.title}
          </h2>
          {config.subtitle && (
            <p className="mt-1.5 text-left text-[15px] leading-relaxed text-[var(--ink-600)] md:text-justify md:text-base">
              {config.subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3DAC3] bg-[#FBF8F1] px-3 py-1 text-xs md:text-[13px] font-semibold tabular-nums text-[#0B3D3A]">
            <span>
              Đúng: {matchedCount}/{totalPairs}
            </span>
          </span>

          {stamped || isCompleted ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F4EA] px-3 py-1 text-xs md:text-[13px] font-semibold text-[#2E8B57]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Đã đóng dấu</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#CBBF9F] bg-[#FBF8F1] px-3 py-1 text-xs md:text-[13px] font-semibold text-[#4A5B60]">
              <span>Chưa đóng dấu</span>
            </span>
          )}

          {(matchedCount > 0 || wrongAttempt) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#CBBF9F] bg-white px-3 py-1.5 text-xs md:text-[13px] font-semibold text-[#0B3D3A] transition-all duration-200 hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          )}
        </div>
      </div>

      {/* Thanh hướng dẫn thao tác */}
      <div className="mt-4 flex items-center gap-2 rounded-[10px] border border-[#E3DAC3] bg-[#FBF8F1] px-3.5 py-2.5 text-left text-xs md:text-[13px] font-medium text-[#0B3D3A]">
        <ArrowLeftRight className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
        <span>{activeSelectionHint}</span>
      </div>

      {/* Phản hồi ngay khi chọn sai kèm gợi ý & cho phép chọn lại */}
      {wrongAttempt && (
        <div
          role="status"
          aria-live="polite"
          className="animate-quiz-shake mt-4 rounded-[12px] border border-[#C44D34]/45 bg-[#FDF1EE] p-4 text-left"
        >
          <div className="flex items-start gap-2.5">
            <XCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D34]"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-sm md:text-[15px] font-bold text-[#9C3520]">
                Chưa chính xác, hãy thử lại!
              </p>
              <p className="text-xs md:text-[13px] font-medium text-[#5A2D24]">
                Cặp vừa chọn: <span className="font-semibold">{wrongAttempt.pairLeft}</span>{' '}
                ↔ <span className="font-semibold">{wrongAttempt.optionLabel}</span>
              </p>
              {wrongAttempt.hint && (
                <p className="text-left text-[14px] leading-relaxed text-[#4A5B60] md:text-justify md:text-[15px]">
                  <span className="font-semibold text-[#0B3D3A]">Gợi ý: </span>
                  {wrongAttempt.hint}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hai cột ghép đôi */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Cột A */}
        <div className="space-y-3">
          <h3 className="text-left font-sans text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            Cột A · Công đoạn
          </h3>

          <div className="space-y-3">
            {config.pairs.map((pair, pairIndex) => {
              const matchedOptionId = matches[pair.id];
              const matchedOption = matchedOptionId
                ? getOptionById(matchedOptionId)
                : undefined;
              const isMatched = Boolean(matchedOption);
              const isSelected = selectedLeftId === pair.id;
              const isWrongTarget = wrongAttempt?.pairId === pair.id;
              const isDragOver = dragOverLeftId === pair.id;
              const theme = PAIR_COLOR_THEMES[pairIndex % PAIR_COLOR_THEMES.length];

              return (
                <div
                  key={pair.id}
                  draggable={!isMatched}
                  onDragStart={(e) => handleDragStart(e, 'left', pair.id)}
                  onDragOver={(e) => {
                    if (!isMatched) {
                      e.preventDefault();
                      setDragOverLeftId(pair.id);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverLeftId === pair.id) {
                      setDragOverLeftId(null);
                    }
                  }}
                  onDrop={(e) => handleDropOnLeft(e, pair.id)}
                  className={`rounded-[12px] border p-3.5 transition-all duration-200 ${
                    isMatched
                      ? theme.cardClass
                      : isDragOver
                        ? 'border-[#C9962E] bg-[#FDF5E4] shadow-sm'
                        : isSelected
                          ? 'border-[#C9962E] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                          : isWrongTarget
                            ? 'border-[#C44D34]/60 bg-white'
                            : 'border-[#E3DAC3] bg-white hover:border-[#C9962E]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectLeft(pair.id)}
                    disabled={isMatched}
                    className={`flex w-full items-center justify-between gap-3 text-left ${
                      isMatched ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {!isMatched && (
                        <GripVertical
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#C9962E]' : 'text-[#A99C7A]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-[15px] md:text-base font-bold leading-snug ${
                          isSelected && !isMatched ? 'text-[#FBF8F1]' : 'text-[#0B3D3A]'
                        }`}
                      >
                        {pair.left}
                      </span>
                    </span>

                    {isMatched ? (
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${theme.badgeClass}`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{theme.pairLabel} · Chính xác!</span>
                      </span>
                    ) : (
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          isSelected
                            ? 'border-[#C9962E] bg-[#C9962E] text-[#0B3D3A]'
                            : 'border-[#E3DAC3] bg-[#FBF8F1] text-[#4A5B60]'
                        }`}
                      >
                        {isSelected ? 'Đang chọn' : 'Chọn'}
                      </span>
                    )}
                  </button>

                  {isMatched && matchedOption && (
                    <div
                      className={`mt-2.5 space-y-1.5 border-t pt-2.5 text-left ${theme.dividerClass}`}
                    >
                      <p className="text-xs md:text-[13px] font-semibold text-[#0B3D3A]">
                        Đã ghép với: <span className="font-bold">{matchedOption.label}</span>
                      </p>
                      <p className="text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify md:text-[15px]">
                        <span className={`font-semibold ${theme.accentTextClass}`}>
                          Giải thích:{' '}
                        </span>
                        {pair.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Cột B */}
        <div className="space-y-3">
          <h3 className="text-left font-sans text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
            Cột B · Vai trò khoa học
          </h3>

          <div className="space-y-3">
            {config.options.map((option) => {
              const pairedWithPairId = usedRightToPairMap.get(option.id);
              const pairedPairIndex = pairedWithPairId
                ? config.pairs.findIndex((p) => p.id === pairedWithPairId)
                : -1;
              const pairedItem =
                pairedPairIndex >= 0 ? config.pairs[pairedPairIndex] : undefined;
              const isUsed = Boolean(pairedItem);
              const isSelected = selectedRightId === option.id;
              const isDragOver = dragOverRightId === option.id;
              const matchedTheme =
                pairedPairIndex >= 0
                  ? PAIR_COLOR_THEMES[pairedPairIndex % PAIR_COLOR_THEMES.length]
                  : null;

              return (
                <button
                  key={option.id}
                  type="button"
                  draggable={!isUsed}
                  onDragStart={(e) => handleDragStart(e, 'right', option.id)}
                  onDragOver={(e) => {
                    if (!isUsed) {
                      e.preventDefault();
                      setDragOverRightId(option.id);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverRightId === option.id) {
                      setDragOverRightId(null);
                    }
                  }}
                  onDrop={(e) => handleDropOnRight(e, option.id)}
                  onClick={() => handleSelectRight(option.id)}
                  disabled={isUsed}
                  className={`flex w-full flex-col items-start justify-between gap-2 rounded-[12px] border p-3.5 text-left transition-all duration-200 ${
                    isUsed && matchedTheme
                      ? `cursor-default ${matchedTheme.cardClass}`
                      : isDragOver
                        ? 'cursor-pointer border-[#C9962E] bg-[#FDF5E4] shadow-sm'
                        : isSelected
                          ? 'cursor-pointer border-[#C9962E] bg-[#0B3D3A] text-[#FBF8F1] shadow-sm'
                          : 'cursor-pointer border-[#E3DAC3] bg-white hover:border-[#C9962E] hover:bg-[#FBF8F1]'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <span className="flex items-start gap-2">
                      {!isUsed && (
                        <GripVertical
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#C9962E]' : 'text-[#A99C7A]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-[15px] md:text-base font-medium leading-snug ${
                          isSelected && !isUsed
                            ? 'text-[#FBF8F1]'
                            : isUsed
                              ? 'font-semibold text-[#0B3D3A]'
                              : 'text-[#17262B]'
                        }`}
                      >
                        {option.label}
                      </span>
                    </span>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                        isUsed && matchedTheme
                          ? matchedTheme.badgeClass
                          : isSelected
                            ? 'border-[#C9962E] bg-[#C9962E] text-[#0B3D3A]'
                            : 'border-[#E3DAC3] bg-[#FBF8F1] text-[#0B3D3A]'
                      }`}
                    >
                      {isUsed && matchedTheme ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{matchedTheme.pairLabel} · Chính xác!</span>
                        </>
                      ) : isSelected ? (
                        'Đang chọn'
                      ) : (
                        'Ghép'
                      )}
                    </span>
                  </div>

                  {isUsed && pairedItem && matchedTheme && (
                    <span className={`text-xs font-semibold ${matchedTheme.accentTextClass}`}>
                      Đã nối với: {pairedItem.left}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hoàn thành 3/3 cặp: Đóng dấu Hộ chiếu & Tổng hợp đáp án */}
      {isCompleted && (
        <div className="animate-quiz-explain mt-6 rounded-[14px] border-2 border-[#C9962E] bg-[#FBF8F1] p-4 shadow-heritage sm:p-6">
          <div className="flex flex-col gap-4 border-b border-[#E3DAC3] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs md:text-[13px] font-bold tracking-wider text-[#2E8B57] uppercase">
                Hoàn thành 3/3 cặp đúng · +{maxScorePerStation} điểm Hộ chiếu
              </p>
              <h3 className="font-display text-lg md:text-2xl font-bold text-[#0B3D3A]">
                Chúc mừng! Bạn đã mở khóa dấu xác thực Hộ chiếu
              </h3>
              <p className="text-xs md:text-[13px] font-medium text-[#4A5B60]">
                Trạm: {stationTitle}
              </p>
            </div>

            <div
              className={`inline-flex shrink-0 flex-col items-center justify-center self-start rounded-[14px] border-2 border-[#C9962E] bg-[#FFFFFF] px-4 py-3 text-center shadow-[0_6px_18px_rgba(11,61,58,0.14)] ring-1 ring-[#0B3D3A]/20 sm:self-center ${
                justStamped ? 'animate-stamp-seal-6' : '-rotate-6'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9962E] bg-[#0B3D3A] text-[#C9962E]">
                <Stamp className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span>ĐÃ ĐÓNG DẤU · QR {stationCode}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-[12px] border border-[#E3DAC3] bg-white p-4 text-left">
              <div className="flex items-center gap-2 text-[#0B3D3A]">
                <ClipboardCheck className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span className="text-xs md:text-[13px] font-bold tracking-wider uppercase">
                  Đáp án đầy đủ &amp; Giải thích tổng hợp
                </span>
              </div>

              {config.summaryAnswer && (
                <p className="mt-2 font-sans text-base md:text-lg font-bold text-[#0B3D3A]">
                  Đáp án đúng: <span className="text-[#137A6F]">{config.summaryAnswer}</span>
                </p>
              )}

              {config.summaryExplanation && (
                <p className="mt-1.5 text-left text-[15px] leading-relaxed text-[#4A5B60] md:text-justify md:text-base">
                  {config.summaryExplanation}
                </p>
              )}
            </div>

            <ul className="space-y-2">
              {config.pairs.map((pair, pairIndex) => {
                const correctOption = getOptionById(pair.rightId);
                const theme = PAIR_COLOR_THEMES[pairIndex % PAIR_COLOR_THEMES.length];
                return (
                  <li
                    key={`summary-${pair.id}`}
                    className={`rounded-[10px] border px-3.5 py-2.5 text-left ${theme.cardClass}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${theme.badgeClass}`}
                      >
                        {theme.pairLabel}
                      </span>
                      <p className="text-sm md:text-[15px] font-bold text-[#0B3D3A]">
                        {pair.left}{' '}
                        <span className="mx-1 text-[#C9962E]" aria-hidden="true">
                          ↔
                        </span>{' '}
                        <span className={theme.accentTextClass}>{correctOption?.label}</span>
                      </p>
                    </div>
                    <p className="mt-1 text-left text-[14px] leading-relaxed text-[#17262B] md:text-justify">
                      {pair.explanation}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] border border-[#CBBF9F] bg-white px-4 py-2 text-sm font-bold text-[#0B3D3A] transition-all duration-200 hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]"
              >
                <RotateCcw className="h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
                <span>Làm lại trò chơi</span>
              </button>

              <a
                href="#/ho-chieu"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#0B3D3A] px-5 py-2 text-sm font-bold text-[#FBF8F1] shadow-sm transition-all duration-200 hover:bg-[#137A6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
              >
                <Stamp className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span>Xem Hộ chiếu</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
