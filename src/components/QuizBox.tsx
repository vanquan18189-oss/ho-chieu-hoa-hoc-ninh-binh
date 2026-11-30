import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Stamp,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion } from '../types/station';

interface QuizBoxProps {
  stationId: string;
  stationCode: string;
  stationTitle: string;
  quiz: QuizQuestion[];
  bestScore: number;
  stamped: boolean;
  maxScorePerStation: number;
  stampThresholdScore: number;
  onPass: (stationId: string, score: number) => void;
  stampLabel?: string;
  retryLabel?: string;
  requirePerfect?: boolean;
  passHeadline?: string;
  passDescription?: string;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const SOUND_STORAGE_KEY = 'ninh_binh_quiz_sound_enabled';
const CONFETTI_COLORS = ['#C9962E', '#E2B857', '#137A6F'];

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function getInitialSoundPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

export function QuizBox({
  stationId,
  stationCode,
  stationTitle,
  quiz,
  bestScore,
  stamped,
  maxScorePerStation,
  stampThresholdScore,
  onPass,
  stampLabel,
  retryLabel = 'Làm lại',
  requirePerfect = false,
  passHeadline,
  passDescription,
}: QuizBoxProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [justStamped, setJustStamped] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundPreference);

  const completedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const confettiTimersRef = useRef<number[]>([]);

  const clearConfettiTimers = () => {
    confettiTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    confettiTimersRef.current = [];
  };

  // Cleanup AudioContext and scheduled confetti bursts on unmount
  useEffect(() => {
    return () => {
      clearConfettiTimers();
      try {
        confetti.reset();
      } catch {
        // Ignore in restricted environments
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Reset attempt state when navigating between stations
  useEffect(() => {
    clearConfettiTimers();
    setSelectedAnswers({});
    setJustStamped(false);
    completedRef.current = false;
  }, [stationId]);

  const getAudioContext = (): AudioContext | null => {
    if (!soundEnabled || typeof window === 'undefined') {
      return null;
    }
    try {
      const AudioCtx =
        window.AudioContext || (window as WebkitAudioWindow).webkitAudioContext;
      if (!AudioCtx) return null;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  };

  // 2 gentle ascending harmonic notes for correct choice
  const playCorrectTone = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25]; // C5 -> E5 clean harmonic interval

      notes.forEach((freq, idx) => {
        const start = now + idx * 0.085;
        const duration = 0.22;

        const osc = ctx.createOscillator();
        const harmonic = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        harmonic.type = 'triangle';
        harmonic.frequency.setValueAtTime(freq * 2, start);

        const harmonicGain = ctx.createGain();
        harmonicGain.gain.setValueAtTime(0.18, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.07, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        harmonic.connect(harmonicGain);
        harmonicGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        harmonic.start(start);
        osc.stop(start + duration + 0.02);
        harmonic.stop(start + duration + 0.02);
      });
    } catch {
      // Ignore Web Audio errors gracefully
    }
  };

  // 1 very soft, short low tone for incorrect choice (never harsh)
  const playWrongTone = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const duration = 0.16;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore Web Audio errors gracefully
    }
  };

  // Soft warm completion chord when stamped (>= 60%)
  const playPassChord = (delaySeconds = 0.24) => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const baseTime = ctx.currentTime + delaySeconds;
      const chordNotes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6

      chordNotes.forEach((freq, idx) => {
        const start = baseTime + idx * 0.06;
        const duration = 0.55;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.045, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.03);
      });
    } catch {
      // Ignore Web Audio errors gracefully
    }
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const activeQuestions = quiz.slice(0, 3);
  const totalQuestions = activeQuestions.length;
  const answeredCount = activeQuestions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const isCompleted = totalQuestions > 0 && answeredCount === totalQuestions;

  const correctCount = activeQuestions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const attemptScore = Math.min(
    maxScorePerStation,
    activeQuestions.reduce((acc, q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        return acc + (q.points > 0 ? q.points : 10);
      }
      return acc;
    }, 0)
  );

  const isPassed =
    isCompleted &&
    (requirePerfect
      ? correctCount === totalQuestions && attemptScore >= maxScorePerStation
      : attemptScore >= stampThresholdScore);

  const triggerGoldTealConfetti = () => {
    clearConfettiTimers();

    const fireBurst = (particleCount: number, spread: number, xOrigin: number) => {
      try {
        confetti({
          particleCount,
          spread,
          startVelocity: 32,
          ticks: 110,
          origin: { x: xOrigin, y: 0.65 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      } catch {
        // Ignore confetti errors in restricted canvas environments
      }
    };

    // 1.5-second celebratory sequence strictly in burnished gold & emerald teal
    fireBurst(42, 62, 0.5);
    confettiTimersRef.current.push(
      window.setTimeout(() => fireBurst(28, 55, 0.35), 420),
      window.setTimeout(() => fireBurst(28, 55, 0.65), 860),
      window.setTimeout(() => {
        try {
          confetti.reset();
        } catch {
          // Ignore
        }
      }, 1550)
    );
  };

  useEffect(() => {
    if (!isCompleted) {
      completedRef.current = false;
      return;
    }

    if (completedRef.current) {
      return;
    }
    completedRef.current = true;

    if (isPassed) {
      onPass(stationId, attemptScore);
      setJustStamped(true);
      playPassChord(0.24);
      triggerGoldTealConfetti();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCompleted, isPassed, stationId, attemptScore, onPass]);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (selectedAnswers[questionId] !== undefined) {
      return;
    }

    const question = activeQuestions.find((q) => q.id === questionId);
    if (question) {
      if (optionIndex === question.correctIndex) {
        playCorrectTone();
      } else {
        playWrongTone();
      }
    }

    setSelectedAnswers((prev) => {
      if (prev[questionId] !== undefined) {
        return prev;
      }
      return {
        ...prev,
        [questionId]: optionIndex,
      };
    });
  };

  const handleRetry = () => {
    clearConfettiTimers();
    try {
      confetti.reset();
    } catch {
      // Ignore
    }
    setSelectedAnswers({});
    setJustStamped(false);
    completedRef.current = false;
  };

  const soundToggleButton = (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'Tắt âm thanh phản hồi' : 'Bật âm thanh phản hồi'}
      title={soundEnabled ? 'Tắt âm thanh phản hồi' : 'Bật âm thanh phản hồi'}
      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--surface-50)] text-[var(--primary-900)] transition-all duration-300 ease-out hover:border-[#C9962E]/70 hover:bg-white active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
    >
      {soundEnabled ? (
        <Volume2 className="h-4 w-4 text-[var(--primary-600)]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 text-[var(--ink-600)]" aria-hidden="true" />
      )}
    </button>
  );

  if (totalQuestions === 0) {
    return (
      <div className="relative rounded-[16px] border border-dashed border-[#CBBF9F] bg-[var(--surface-100)]/60 p-6 text-center">
        <div className="absolute top-3 right-3">{soundToggleButton}</div>
        <p className="pr-10 text-[15px] md:text-base font-semibold text-[var(--ink-900)]">
          Bộ 3 câu hỏi CHEM-QUIZ của Trạm QR {stationCode} đang chờ nạp dữ liệu chi tiết.
        </p>
        <p className="mt-1 text-xs md:text-[13px] font-medium text-[var(--ink-600)]">
          Khi hoàn thành đạt từ 60% số điểm (18/30 điểm), hệ thống sẽ tự động đóng dấu hộ chiếu.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status Summary Bar with Top-Right Sound Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface-100)] px-4 py-3">
        <div className="flex items-center gap-2 text-xs md:text-[13px] font-semibold text-[var(--ink-900)]">
          <HelpCircle className="h-4 w-4 shrink-0 text-[var(--primary-600)]" aria-hidden="true" />
          <span className="tabular-nums">
            Đã trả lời {answeredCount}/{totalQuestions} câu · Mỗi câu đúng +10 điểm
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          <span className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
            Kỷ lục trạm: {bestScore}/{maxScorePerStation} điểm
          </span>
          {stamped && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F4EA] px-2.5 py-0.5 text-xs md:text-[13px] font-semibold text-[#2E8B57]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đã đóng dấu</span>
            </span>
          )}
          {soundToggleButton}
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-5">
        {activeQuestions.map((q, qIdx) => {
          const selected = selectedAnswers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrectChoice = selected === q.correctIndex;
          const questionPoints = q.points > 0 ? q.points : 10;

          return (
            <div
              key={q.id}
              className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-50)] p-5 shadow-heritage sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs md:text-[13px] font-semibold tracking-wider text-[var(--primary-600)] uppercase tabular-nums">
                  {q.badge || `Câu hỏi ${qIdx + 1}/${totalQuestions}`}
                </p>
                <span className="text-xs md:text-[13px] font-semibold tabular-nums text-[var(--accent-700)]">
                  +{questionPoints} điểm
                </span>
              </div>

              <h3 className="mt-2 font-display text-base md:text-lg font-semibold leading-snug text-[var(--ink-900)]">
                {q.question}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5">
                {q.options.slice(0, 4).map((optionText, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;

                  let optionClasses =
                    'border-[var(--line)] bg-white text-[var(--ink-900)] hover:border-[#137A6F] hover:bg-[#FBF8F1] hover:translate-x-1 active:scale-[0.98]';

                  if (hasAnswered) {
                    if (isThisCorrect && isThisSelected) {
                      optionClasses =
                        'border-[#2E8B57] bg-[#E4F4EA] text-[#17262B] font-semibold animate-quiz-correct';
                    } else if (isThisCorrect) {
                      optionClasses =
                        'border-[#2E8B57] bg-[#E4F4EA] text-[#17262B] font-semibold';
                    } else if (isThisSelected && !isThisCorrect) {
                      optionClasses =
                        'border-[#C2553A] bg-[#FBE9E3] text-[#17262B] font-semibold animate-quiz-shake';
                    } else {
                      optionClasses =
                        'border-[var(--line)] bg-[var(--surface-50)] text-[var(--ink-600)] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={`${q.id}-opt-${optIdx}`}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`relative flex min-h-[46px] w-full items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-left text-[15px] md:text-base font-medium transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)] ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${optionClasses}`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px] border text-xs md:text-[13px] font-semibold transition-colors duration-200 ${
                            hasAnswered && isThisCorrect
                              ? 'border-[#2E8B57]/50 bg-[#2E8B57] text-white'
                              : hasAnswered && isThisSelected && !isThisCorrect
                                ? 'border-[#C2553A]/50 bg-[#C2553A] text-white'
                                : 'border-[var(--line)] bg-[var(--surface-100)] text-[var(--primary-900)]'
                          }`}
                        >
                          {OPTION_LABELS[optIdx]}
                        </span>
                        <span className="leading-relaxed">{optionText}</span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        {hasAnswered && isThisCorrect && (
                          <CheckCircle2
                            className="h-5 w-5 text-[#2E8B57]"
                            aria-label="Đáp án đúng"
                          />
                        )}
                        {hasAnswered && isThisSelected && !isThisCorrect && (
                          <XCircle
                            className="h-5 w-5 text-[#C2553A]"
                            aria-label="Đáp án chưa đúng"
                          />
                        )}
                      </span>

                      {/* Floating "+10 điểm" badge when student picks the correct option */}
                      {hasAnswered && isThisSelected && isThisCorrect && (
                        <span
                          aria-hidden="true"
                          className="animate-quiz-float-points pointer-events-none absolute -top-3 right-4 rounded-full border border-[#2E8B57]/40 bg-[#E4F4EA] px-2.5 py-0.5 text-xs md:text-[13px] font-bold tabular-nums text-[#2E8B57] shadow-sm"
                        >
                          +{questionPoints} điểm
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Scientific Explanation with smooth slide-down fade-in */}
              {hasAnswered && (
                <div
                  className={`animate-quiz-explain mt-4 rounded-[12px] border p-4 text-[15px] md:text-base leading-relaxed ${
                    isCorrectChoice
                      ? 'border-[#2E8B57]/40 bg-[#E4F4EA]/75 text-[#17262B]'
                      : 'border-[#C2553A]/40 bg-[#FBE9E3]/80 text-[#17262B]'
                  }`}
                >
                  <p
                    className={`text-left text-xs md:text-[13px] font-semibold uppercase ${
                      isCorrectChoice ? 'text-[#2E8B57]' : 'text-[#C2553A]'
                    }`}
                  >
                    {isCorrectChoice
                      ? `Chính xác (+${questionPoints} điểm) · Giải thích khoa học`
                      : 'Chưa chính xác · Giải thích khoa học'}
                  </p>
                  <p className="mt-1 text-left text-[15px] leading-relaxed text-[var(--ink-900)] md:text-justify md:text-base">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion Result & Passport Stamp Celebration */}
      {isCompleted && (
        <div
          className={`animate-quiz-explain rounded-[16px] border p-6 shadow-heritage ${
            isPassed
              ? 'border-[#2E8B57]/45 bg-[#E4F4EA]'
              : 'border-[#C2553A]/40 bg-[#FBE9E3]'
          }`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p
                className={`text-xs md:text-[13px] font-semibold tracking-wider uppercase ${
                  isPassed ? 'text-[#2E8B57]' : 'text-[#C2553A]'
                }`}
              >
                {isPassed
                  ? passHeadline || 'Chúc mừng bạn đã giải mã thành công!'
                  : requirePerfect
                    ? `Chưa đạt ngưỡng đóng dấu (cần ${totalQuestions}/${totalQuestions} câu đúng)`
                    : 'Chưa đạt ngưỡng đóng dấu (cần ≥ 60%)'}
              </p>

              <h3 className="mt-1 font-display text-[22px] md:text-[28px] font-bold tabular-nums text-[var(--ink-900)]">
                Kết quả: {attemptScore}/{maxScorePerStation} điểm ({correctCount}/{totalQuestions}{' '}
                câu đúng)
              </h3>

              <p className="mt-1.5 text-[15px] md:text-base leading-relaxed text-[var(--ink-600)] text-left md:text-justify">
                {isPassed
                  ? passDescription ||
                    `Điểm cao nhất của bạn tại ${stationTitle} đã được lưu vào Hộ chiếu (không cộng trùng).`
                  : requirePerfect
                    ? `Bạn cần trả lời đúng đủ ${totalQuestions}/${totalQuestions} câu (${maxScorePerStation}/${maxScorePerStation} điểm) để mở khóa dấu “${stampLabel || `ĐÃ ĐÓNG DẤU QR ${stationCode}`}”.`
                    : `Bạn cần tối thiểu ${stampThresholdScore}/${maxScorePerStation} điểm (từ 2/3 câu đúng) để nhận dấu xác thực trạm QR ${stationCode}.`}
              </p>
            </div>

            {isPassed && (
              <div
                className={`inline-flex shrink-0 flex-col items-center justify-center rounded-[14px] border-2 border-[#C9962E] bg-[#FBF8F1] px-4 py-3 text-center shadow-sm ${
                  justStamped ? 'animate-stamp-impress' : '-rotate-4'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[#2E8B57]">
                  <Stamp className="h-5 w-5" aria-hidden="true" />
                  <Award className="h-5 w-5 text-[#C9962E]" aria-hidden="true" />
                </div>
                <span className="mt-1 text-xs md:text-[13px] font-semibold tracking-wider text-[#0B3D3A] uppercase">
                  {stampLabel || `ĐÃ ĐÓNG DẤU QR ${stationCode}`}
                </span>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] bg-[var(--primary-900)] px-5 py-2.5 text-sm font-semibold text-[var(--surface-50)] transition-all duration-300 ease-out hover:bg-[var(--primary-600)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-500)]"
            >
              <RotateCcw className="h-4 w-4 text-[var(--accent-500)]" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>

            <a
              href="#/ho-chieu"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--line)] bg-[var(--surface-50)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-900)] transition-all duration-300 ease-out hover:bg-[var(--surface-100)] active:scale-[0.98]"
            >
              <Stamp className="h-4 w-4 text-[var(--primary-600)]" aria-hidden="true" />
              <span>Xem Hộ chiếu</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
