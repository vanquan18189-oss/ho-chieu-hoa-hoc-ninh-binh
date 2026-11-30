import { useCallback, useEffect, useState } from 'react';
import { STATIONS } from '../data/stations';
import type { PassportProgress, StationPassportRecord } from '../types/station';

const STORAGE_KEY = 'ninh_binh_chemistry_passport_v1';

export const MAX_SCORE_PER_STATION = 30;
export const TOTAL_STATIONS = STATIONS.length; // 12
export const TOTAL_MAX_SCORE = TOTAL_STATIONS * MAX_SCORE_PER_STATION; // 360
export const STAMP_THRESHOLD_RATIO = 0.6; // >= 60% (>= 18 / 30 points)
export const STAMP_THRESHOLD_SCORE = Math.ceil(MAX_SCORE_PER_STATION * STAMP_THRESHOLD_RATIO);

const VALID_STATION_IDS = new Set(STATIONS.map((s) => s.id));

function buildInitialRecords(): Record<string, StationPassportRecord> {
  const records: Record<string, StationPassportRecord> = {};
  for (const station of STATIONS) {
    records[station.id] = {
      stationId: station.id,
      bestScore: 0,
      stamped: false,
    };
  }
  return records;
}

function normalizeProgress(raw: unknown): PassportProgress {
  const baseRecords = buildInitialRecords();

  if (raw && typeof raw === 'object' && 'records' in raw) {
    const candidate = (raw as { records?: unknown }).records;
    if (candidate && typeof candidate === 'object') {
      for (const [stationId, entry] of Object.entries(candidate as Record<string, unknown>)) {
        if (!VALID_STATION_IDS.has(stationId) || !entry || typeof entry !== 'object') {
          continue;
        }
        const rawScore = Number((entry as { bestScore?: unknown }).bestScore);
        const clampedScore = Number.isFinite(rawScore)
          ? Math.min(MAX_SCORE_PER_STATION, Math.max(0, Math.round(rawScore)))
          : 0;
        const stamped = clampedScore >= STAMP_THRESHOLD_SCORE;
        const updatedAt =
          typeof (entry as { updatedAt?: unknown }).updatedAt === 'string'
            ? (entry as { updatedAt: string }).updatedAt
            : undefined;

        baseRecords[stationId] = {
          stationId,
          bestScore: clampedScore,
          stamped,
          updatedAt,
        };
      }
    }
  }

  let totalScore = 0;
  let stampedCount = 0;
  for (const station of STATIONS) {
    const rec = baseRecords[station.id];
    totalScore += rec.bestScore;
    if (rec.stamped) {
      stampedCount += 1;
    }
  }

  return {
    records: baseRecords,
    totalScore: Math.min(TOTAL_MAX_SCORE, totalScore),
    stampedCount,
    lastUpdatedAt:
      raw && typeof raw === 'object' && typeof (raw as { lastUpdatedAt?: unknown }).lastUpdatedAt === 'string'
        ? (raw as { lastUpdatedAt: string }).lastUpdatedAt
        : undefined,
  };
}

function loadFromStorage(): PassportProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return normalizeProgress(null);
    }
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      return normalizeProgress(null);
    }
    const parsed: unknown = JSON.parse(serialized);
    return normalizeProgress(parsed);
  } catch {
    return normalizeProgress(null);
  }
}

function saveToStorage(progress: PassportProgress): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  } catch {
    // Ignore storage quota or private-mode access errors safely
  }
}

export function usePassport() {
  const [progress, setProgress] = useState<PassportProgress>(() => loadFromStorage());

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setProgress(loadFromStorage());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const recordStationScore = useCallback((stationId: string, rawScore: number) => {
    if (!VALID_STATION_IDS.has(stationId)) {
      return;
    }
    const clampedScore = Number.isFinite(rawScore)
      ? Math.min(MAX_SCORE_PER_STATION, Math.max(0, Math.round(rawScore)))
      : 0;

    setProgress((prev) => {
      const currentRecord = prev.records[stationId] ?? {
        stationId,
        bestScore: 0,
        stamped: false,
      };
      // Keep the highest score achieved; never accumulate duplicate scores
      const nextBestScore = Math.max(currentRecord.bestScore, clampedScore);
      const nextStamped = nextBestScore >= STAMP_THRESHOLD_SCORE;
      const now = new Date().toISOString();

      const nextProgress = normalizeProgress({
        records: {
          ...prev.records,
          [stationId]: {
            stationId,
            bestScore: nextBestScore,
            stamped: nextStamped,
            updatedAt: now,
          },
        },
        lastUpdatedAt: now,
      });

      saveToStorage(nextProgress);
      return nextProgress;
    });
  }, []);

  const resetPassport = useCallback(() => {
    const fresh = normalizeProgress(null);
    saveToStorage(fresh);
    setProgress(fresh);
  }, []);

  const getStationRecord = useCallback(
    (stationId: string): StationPassportRecord => {
      return (
        progress.records[stationId] ?? {
          stationId,
          bestScore: 0,
          stamped: false,
        }
      );
    },
    [progress.records]
  );

  return {
    progress,
    recordStationScore,
    resetPassport,
    getStationRecord,
    maxScorePerStation: MAX_SCORE_PER_STATION,
    totalMaxScore: TOTAL_MAX_SCORE,
    totalStations: TOTAL_STATIONS,
    stampThresholdScore: STAMP_THRESHOLD_SCORE,
  };
}
