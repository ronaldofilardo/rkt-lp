import type { MatchReplayFixture, ReplayEvent } from '@/types/replay.types';
import { ReplayEvent as ReplayEventRow } from './ReplayEvent';

type ReplayParticipant = MatchReplayFixture['p1'];

interface Props {
  visibleEvents: readonly ReplayEvent[];
  p1: ReplayParticipant;
  p2: ReplayParticipant;
  isFinished: boolean;
}

export function MatchReplayTimeline({ visibleEvents, p1, p2, isFinished }: Props) {
  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-telemetry-border/10 px-4 py-2">
        <span className="shrink-0 font-mono text-sm text-telemetry-text-muted">
          Último ponto
        </span>
        {visibleEvents.length > 0 ? (
          <p className="flex min-w-0 items-center justify-end gap-1.5 font-mono text-sm text-telemetry-text-primary">
            <span className="truncate">
              {visibleEvents[visibleEvents.length - 1].label}
            </span>
            {!isFinished && (
              <span
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-telemetry-volt"
                style={{ animation: 'pillar-pulse 1.4s ease-in-out infinite' }}
                aria-hidden="true"
              />
            )}
          </p>
        ) : (
          <p className="truncate font-mono text-xs text-telemetry-text-muted">Aguardando pontos…</p>
        )}
      </div>

      <div
        className="h-[248px] divide-y divide-telemetry-border/5 overflow-y-auto px-4 [scrollbar-width:thin]"
        aria-label="Linha do tempo de pontos"
      >
        {visibleEvents.length === 0 ? (
          <div className="py-6 text-center font-mono text-xs text-telemetry-text-muted">
            Partida iniciando…
          </div>
        ) : (
          [...visibleEvents].reverse().map((ev, i) => (
            <ReplayEventRow
              key={`${ev.seq}-${ev.scoreAfter}`}
              event={ev}
              score={ev.scoreAfter}
              winnerInitials={ev.winner === 'p1' ? p1.initials : p2.initials}
              index={i}
            />
          ))
        )}
      </div>

      <div className="border-t border-telemetry-border/10 px-4 py-2">
        <p className="font-mono text-xs-extra text-telemetry-text-muted/50">
          Partida demonstrativa · dados reais · Academia RKT
        </p>
      </div>
    </>
  );
}
