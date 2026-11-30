import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Stamp,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { GreenSquadGameConfig } from '../types/station';

interface GreenSquadGameBoxProps {
  stationId: string;
  stationCode: string;
  stationTitle: string;
  config: GreenSquadGameConfig;
  bestScore: number;
  stamped: boolean;
  maxScorePerStation: number;
  onPass: (stationId: string, score: number) => void;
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

export function GreenSquadGameBox({
  stationId,
  stationCode,
  stationTitle,
  config,
  bestScore,
  stamped,
  maxScorePerStation,
  onPass,
}: GreenSquadGameBoxProps) {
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

  const playSuccessTone = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.085;
        const duration = 0.22;

        const osc = ctx.createOscillator();
        const harmonic = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        harmonic.type = 'sine';
        harmonic.frequency.setValueAtTime(freq * 2, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        const harmonicGain = ctx.createGain();
        harmonicGain.gain.setValueAtTime(0.015, start);
        harmonicGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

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
      // Ignore safely
    }
  };

  const playWarningTone = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.14);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.18);
    } catch {
      // Ignore safely
    }
  };

  const playStampCelebrationFanfare = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((freq, idx) => {
        const start = now + idx * 0.095;
        const duration = idx === chord.length - 1 ? 0.48 : 0.28;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.085, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.02);
      });
    } catch {
      // Ignore safely
    }
  };

  const triggerStampConfetti = () => {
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
      }, 100);

      const burstB = window.setTimeout(() => {
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { x: 0.75, y: 0.65 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      }, 250);

      confettiTimersRef.current.push(burstA, burstB);
    } catch {
      // Ignore safely
    }
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const missions = config.missions;
  const totalMissions = missions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const isCompleted = answeredCount === totalMissions && totalMissions > 0;

  let correctCount = 0;
  let attemptScore = 0;
  missions.forEach((m) => {
    const selected = selectedAnswers[m.id];
    if (selected === m.correctIndex) {
      correctCount += 1;
      attemptScore += m.points;
    }
  });

  const isPerfectPass = isCompleted && correctCount === totalMissions;

  const handleSelectOption = (missionId: string, optionIndex: number) => {
    if (selectedAnswers[missionId] !== undefined) return;

    const targetMission = missions.find((m) => m.id === missionId);
    const isCorrect = targetMission?.correctIndex === optionIndex;

    const nextAnswers = {
      ...selectedAnswers,
      [missionId]: optionIndex,
    };
    setSelectedAnswers(nextAnswers);

    const nextAnsweredCount = Object.keys(nextAnswers).length;
    const willComplete = nextAnsweredCount === totalMissions;

    let nextCorrectCount = 0;
    let nextScore = 0;
    missions.forEach((m) => {
      if (nextAnswers[m.id] === m.correctIndex) {
        nextCorrectCount += 1;
        nextScore += m.points;
      }
    });

    if (isCorrect) {
      playSuccessTone();
    } else {
      playWarningTone();
    }

    if (willComplete && !completedRef.current) {
      completedRef.current = true;
      if (nextCorrectCount === totalMissions) {
        setJustStamped(true);
        // Never double-add passport score: usePassport uses Math.max(bestScore, nextScore)
        onPass(stationId, nextScore);
        playStampCelebrationFanfare();
        triggerStampConfetti();
      }
    }
  };

  const handleRetry = () => {
    clearConfettiTimers();
    setSelectedAnswers({});
    setJustStamped(false);
    completedRef.current = false;
  };

  return (
    <div className="space-y-6">
      {/* Banner bối cảnh nhập vai + thanh trạng thái */}
      <div className="rounded-[16px] border border-[var(--line)] bg-[var(--surface-100)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#0B3D3A] px-3 py-1 text-xs md:text-[13px] font-bold tracking-wider text-[#FBF8F1] uppercase tabular-nums">
              <ShieldCheck className="h-4 w-4 text-[#C9962E]" aria-hidden="true" />
              <span>
                Hoàn thành: {answeredCount}/{totalMissions} nhiệm vụ
              </span>
            </span>

            <span className="text-xs md:text-[13px] font-semibold text-[#4A5B60] tabular-nums">
              Điểm hiện tại:{' '}
              <strong className="text-[#0B3D3A]">
                {attemptScore}/{maxScorePerStation} điểm
              </strong>
              {bestScore > 0 ? ` · Cao nhất đã lưu: ${bestScore}/${maxScorePerStation} điểm` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {stamped && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F4EA] px-3 py-1 text-xs md:text-[13px] font-semibold text-[#2E8B57]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đã đóng dấu QR {stationCode}</span>
              </span>
            )}

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Tắt âm thanh phản hồi' : 'Bật âm thanh phản hồi'}
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--surface-50)] text-[var(--ink-600)] transition-colors duration-200 hover:border-[#C9962E] hover:text-[var(--ink-900)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#137A6F]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#8B8E8F]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3 Nhiệm vụ */}
      <div className="space-y-5">
        {missions.map((mission) => {
          const chosenIndex = selectedAnswers[mission.id];
          const hasAnswered = chosenIndex !== undefined;
          const isCorrectChoice = hasAnswered && chosenIndex === mission.correctIndex;

          return (
            <div
              key={mission.id}
              className={`rounded-[16px] border bg-[var(--surface-50)] p-5 shadow-heritage transition-colors duration-300 sm:p-6 ${
                hasAnswered
                  ? isCorrectChoice
                    ? 'border-[#2E8B57]/55'
                    : 'border-[#C2553A]/50'
                  : 'border-[var(--line)]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#0B3D3A] px-2.5 py-1 text-xs md:text-[13px] font-bold tracking-wider text-[#C9962E] uppercase">
                  {mission.badge}
                </span>

                <div className="flex items-center gap-2">
                  {hasAnswered && isCorrectChoice && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Khiên xanh (+{mission.points}đ)</span>
                    </span>
                  )}

                  {hasAnswered && !isCorrectChoice && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C2553A]/40 bg-[#FBE9E3] px-2.5 py-0.5 text-xs font-bold text-[#C2553A]">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Cảnh báo (0đ)</span>
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-3 text-left font-display text-lg font-bold leading-snug text-[#0B3D3A] sm:text-xl">
                {mission.question}
              </h3>

              <div className="mt-4 grid gap-2.5">
                {mission.options.map((optionText, optIdx) => {
                  const isThisSelected = chosenIndex === optIdx;
                  const isThisCorrect = optIdx === mission.correctIndex;

                  let stateStyle =
                    'border-[#E3DAC3] bg-white text-[#17262B] hover:border-[#137A6F] hover:bg-[#F3EDDD]/60 cursor-pointer';
                  let animClass = '';

                  if (hasAnswered) {
                    if (isThisCorrect) {
                      stateStyle =
                        'border-[#2E8B57] bg-[#E4F4EA] text-[#17262B] font-semibold cursor-default';
                      if (isThisSelected) {
                        animClass = 'animate-quiz-correct';
                      }
                    } else if (isThisSelected) {
                      stateStyle =
                        'border-[#C2553A] bg-[#FBE9E3] text-[#17262B] cursor-default';
                      animClass = 'animate-quiz-shake';
                    } else {
                      stateStyle =
                        'border-[#E3DAC3]/80 bg-[#F3EDDD]/45 text-[#4A5B60] opacity-75 cursor-default';
                    }
                  }

                  return (
                    <button
                      key={`${mission.id}-opt-${optIdx}`}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(mission.id, optIdx)}
                      className={`group flex min-h-[48px] w-full items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-left text-[15px] md:text-base transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E] ${
                        !hasAnswered ? 'active:scale-[0.985]' : ''
                      } ${stateStyle} ${animClass}`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            hasAnswered && isThisCorrect
                              ? 'bg-[#2E8B57] text-white'
                              : hasAnswered && isThisSelected && !isThisCorrect
                                ? 'bg-[#C2553A] text-white'
                                : 'bg-[#F3EDDD] text-[#0B3D3A] group-hover:bg-[#137A6F] group-hover:text-white'
                          }`}
                        >
                          {OPTION_LABELS[optIdx]}
                        </span>
                        <span className="leading-relaxed">{optionText}</span>
                      </span>

                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#2E8B57]"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle
                          className="h-5 w-5 shrink-0 text-[#C2553A]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Phản hồi ngay kèm Khiên xanh / Cảnh báo & Giải thích khoa học */}
              {hasAnswered && (
                <div
                  className={`animate-quiz-explain mt-4 rounded-[12px] border p-4 text-[15px] md:text-base leading-relaxed ${
                    isCorrectChoice
                      ? 'border-emerald-300 bg-emerald-50 text-[#17262B]'
                      : 'border-[#C2553A]/45 bg-[#FBE9E3]/85 text-[#17262B]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isCorrectChoice ? (
                      <>
                        <ShieldCheck
                          className="h-5 w-5 shrink-0 text-[#2E8B57]"
                          aria-hidden="true"
                        />
                        <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#2E8B57] uppercase">
                          Khiên xanh kích hoạt (+{mission.points} điểm) · Giải thích khoa học
                        </p>
                      </>
                    ) : (
                      <>
                        <AlertTriangle
                          className="h-5 w-5 shrink-0 text-[#C2553A]"
                          aria-hidden="true"
                        />
                        <p className="text-left text-xs md:text-[13px] font-bold tracking-wider text-[#C2553A] uppercase">
                          Cảnh báo · Giải thích khoa học
                        </p>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-left text-[15px] leading-relaxed text-[#17262B] md:text-justify md:text-base">
                    {mission.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tổng kết điểm, Con dấu Chiến binh xanh Xuân Thủy & Chơi lại */}
      {isCompleted && (
        <div
          className={`animate-quiz-explain rounded-[16px] border-2 p-5 shadow-heritage sm:p-6 ${
            isPerfectPass
              ? 'border-[#C9962E] bg-[#FBF8F1]'
              : 'border-[#C2553A]/45 bg-[#FBE9E3]'
          }`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <p
                className={`text-xs md:text-[13px] font-bold tracking-wider uppercase ${
                  isPerfectPass ? 'text-[#2E8B57]' : 'text-[#C2553A]'
                }`}
              >
                {isPerfectPass
                  ? 'Hoàn thành xuất sắc 3/3 nhiệm vụ bảo vệ Xuân Thủy!'
                  : `Bạn hoàn thành ${correctCount}/${totalMissions} nhiệm vụ (cần 3/3 để nhận dấu)`}
              </p>

              <h3 className="font-display text-[22px] md:text-[28px] font-bold tabular-nums text-[#0B3D3A]">
                Tổng điểm đạt được: {attemptScore}/{maxScorePerStation} điểm ({correctCount}/
                {totalMissions} nhiệm vụ)
              </h3>

              {isPerfectPass ? (
                <div className="space-y-1">
                  <p className="text-left text-[15px] font-semibold italic text-[#137A6F] md:text-base">
                    “{config.stampMessage}”
                  </p>
                  <p className="text-left text-xs md:text-[13px] leading-relaxed text-[#4A5B60]">
                    Điểm Hộ chiếu của {stationTitle} đã được ghi nhận tối đa{' '}
                    {maxScorePerStation} điểm (không cộng trùng khi chơi lại).
                  </p>
                </div>
              ) : (
                <p className="text-left text-[15px] leading-relaxed text-[#4A5B60] md:text-justify md:text-base">
                  Hãy bấm “Chơi lại” để hoàn thành chính xác cả 3/3 nhiệm vụ và mở khóa con dấu “
                  {config.stampTitle}”.
                </p>
              )}
            </div>

            {isPerfectPass && (
              <div
                className={`inline-flex shrink-0 flex-col items-center justify-center self-start rounded-[14px] border-2 border-[#C9962E] bg-white px-4 py-3 text-center shadow-[0_8px_20px_rgba(11,61,58,0.14)] ring-1 ring-[#0B3D3A]/20 sm:self-center ${
                  justStamped ? 'animate-stamp-seal-6' : '-rotate-6'
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9962E] bg-[#0B3D3A] text-[#C9962E]">
                  <Stamp className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-1.5 flex items-center gap-1 text-xs md:text-[13px] font-bold tracking-wider text-[#0B3D3A] uppercase">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#C9962E]" aria-hidden="true" />
                  <span>{config.stampTitle}</span>
                </span>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E3DAC3] pt-4">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] border border-[#CBBF9F] bg-white px-4 py-2.5 text-sm font-bold text-[#0B3D3A] transition-all duration-200 hover:border-[#0B3D3A] hover:bg-[#F3EDDD] active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4 shrink-0 text-[#8A6414]" aria-hidden="true" />
              <span>Chơi lại</span>
            </button>

            {(isPerfectPass || stamped) && (
              <a
                href="#/ho-chieu"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-[#0B3D3A] px-5 py-2.5 text-sm font-bold text-[#FBF8F1] shadow-sm transition-all duration-200 hover:bg-[#137A6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9962E]"
              >
                <Stamp className="h-4 w-4 shrink-0 text-[#C9962E]" aria-hidden="true" />
                <span>Xem Hộ chiếu</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
