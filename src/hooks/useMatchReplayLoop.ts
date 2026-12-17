import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReplayEvent } from '@/types/replay.types';

const FINISH_PAUSE_MS = 3500;
export const FADE_OUT_MS = 700;
const MAX_VISIBLE = 6;
const INITIAL_DELAY_MS = 1800;

export type ReplayPhase = 'playing' | 'finished' | 'fading';

export function useMatchReplayLoop(events: readonly ReplayEvent[]) {
  const [visibleEvents, setVisibleEvents] = useState<ReplayEvent[]>([]);
  const [currentScore, setCurrentScore] = useState('0–0');
  const [phase, setPhase] = useState<ReplayPhase>('playing');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [opacity, setOpacity] = useState(1);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const elapsedRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reducedMotion = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (elapsedRef.current) clearInterval(elapsedRef.current);
  }, []);

  const startElapsedCounter = useCallback(() => {
    setElapsedSec(0);
    if (elapsedRef.current) clearInterval(elapsedRef.current);
    elapsedRef.current = setInterval(() => setElapsedSec((s) => s + 1), 1000);
  }, []);

  const runReplay = useCallback(() => {
    setVisibleEvents([]);
    setCurrentScore('0–0');
    setPhase('playing');
    setOpacity(1);
    startElapsedCounter();
    let idx = 0;

    const scheduleFinish = (lastDelayMs: number) => {
      timerRef.current = setTimeout(() => {
        setPhase('finished');
        timerRef.current = setTimeout(() => {
          if (reducedMotion.current) {
            runReplay();
            return;
          }
          setPhase('fading');
          setOpacity(0);
          timerRef.current = setTimeout(runReplay, FADE_OUT_MS);
        }, FINISH_PAUSE_MS);
      }, lastDelayMs);
    };

    const scheduleNext = (delayMs: number) => {
      timerRef.current = setTimeout(() => {
        const ev = events[idx++];
        setVisibleEvents((prev) => {
          const next = [...prev, ev];
          return next.length > MAX_VISIBLE ? next.slice(next.length - MAX_VISIBLE) : next;
        });
        setCurrentScore(ev.scoreAfter);
        startElapsedCounter();
        if (idx < events.length) scheduleNext(ev.tMs);
        else scheduleFinish(ev.tMs);
      }, delayMs);
    };

    scheduleNext(INITIAL_DELAY_MS);
  }, [events, startElapsedCounter]);

  useEffect(() => {
    runReplay();
    return clearTimers;
  }, [runReplay, clearTimers]);

  return { visibleEvents, currentScore, phase, elapsedSec, opacity };
}
