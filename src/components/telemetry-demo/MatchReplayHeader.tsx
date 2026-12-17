import type { MatchReplayFixture } from '@/types/replay.types';

type ReplayParticipant = MatchReplayFixture['p1'];

interface Props {
  p1: ReplayParticipant;
  p2: ReplayParticipant;
  formatLabel: string;
  isFinished: boolean;
  onReportClick?: () => void;
}

export function MatchReplayHeader({ p1, p2, formatLabel, isFinished, onReportClick }: Props) {
  return (
    <div className="space-y-2 border-b border-telemetry-border/10 px-4 py-3">
      <div className="text-center">
        <p className="truncate font-mono text-base font-semibold">
          <span className="text-telemetry-text-primary">{p1.name}</span>
          <span className="text-telemetry-text-muted"> × </span>
          <span className="text-telemetry-volt">{p2.name}</span>
        </p>
        <p className="font-mono text-xs text-telemetry-text-muted">{formatLabel}</p>
      </div>

      <div className="flex items-center justify-between gap-3">
        {isFinished ? (
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-telemetry-elevated px-2.5 py-1 font-mono text-xs font-semibold text-telemetry-text-muted">
            Encerrada
          </span>
        ) : (
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-telemetry-error/10 px-2.5 py-1 font-mono text-xs font-semibold text-telemetry-error">
            <span
              className="h-1.5 w-1.5 rounded-full bg-telemetry-error"
              style={{ animation: 'pillar-pulse 1.4s ease-in-out infinite' }}
              aria-hidden="true"
            />
            Ao vivo
          </span>
        )}

        {onReportClick && (
          <button
            type="button"
            onClick={onReportClick}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-telemetry-border/20 bg-telemetry-active px-2.5 py-1.5 font-mono text-xs font-semibold text-telemetry-text-primary transition-colors hover:border-telemetry-volt/40 hover:text-telemetry-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
          >
            Ver relatório
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
