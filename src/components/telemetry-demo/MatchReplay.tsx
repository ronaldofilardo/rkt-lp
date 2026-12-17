'use client';

import type { MatchReplayFixture } from '@/types/replay.types';
import { FADE_OUT_MS, useMatchReplayLoop } from '@/hooks/useMatchReplayLoop';
import { MatchReplayHeader } from './MatchReplayHeader';
import { MatchReplayScoreboard } from './MatchReplayScoreboard';
import { MatchReplayTimeline } from './MatchReplayTimeline';

interface Props {
  fixture: MatchReplayFixture;
  onReportClick?: () => void;
}

export function MatchReplay({ fixture, onReportClick }: Props) {
  const { p1, p2, events, finalScore, winner, formatLabel } = fixture;
  const { visibleEvents, currentScore, phase, elapsedSec, opacity } = useMatchReplayLoop(events);
  const isFinished = phase === 'finished' || phase === 'fading';

  return (
    <div
      className="rounded-2xl border border-telemetry-border/10 bg-telemetry-card"
      style={{
        opacity,
        transition: phase === 'fading' ? `opacity ${FADE_OUT_MS}ms var(--rkt-ease-exit)` : 'none',
      }}
      aria-label="Simulação de transmissão ao vivo de partida RKT"
      aria-live="polite"
      aria-atomic="false"
    >
      <MatchReplayHeader
        p1={p1}
        p2={p2}
        formatLabel={formatLabel}
        isFinished={isFinished}
        onReportClick={onReportClick}
      />
      <MatchReplayScoreboard
        p1={p1}
        p2={p2}
        currentScore={currentScore}
        elapsedSec={elapsedSec}
        isFinished={isFinished}
        winner={winner}
        finalScore={finalScore}
      />
      <MatchReplayTimeline
        visibleEvents={visibleEvents}
        p1={p1}
        p2={p2}
        isFinished={isFinished}
      />
    </div>
  );
}
