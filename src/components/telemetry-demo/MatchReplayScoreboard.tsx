import type { MatchReplayFixture, ReplayPlayer } from '@/types/replay.types';

type ReplayParticipant = MatchReplayFixture['p1'];

interface Props {
  p1: ReplayParticipant;
  p2: ReplayParticipant;
  currentScore: string;
  elapsedSec: number;
  isFinished: boolean;
  winner: ReplayPlayer;
  finalScore: string;
}

export function MatchReplayScoreboard({
  p1,
  p2,
  currentScore,
  elapsedSec,
  isFinished,
  winner,
  finalScore,
}: Props) {
  const winnerName = winner === 'p1' ? p1.name : p2.name;

  return (
    <div className="border-b border-telemetry-border/10 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="text-left">
          <p className="font-mono text-sm text-telemetry-text-muted">{p1.name}</p>
          <p
            className={`font-mono text-2xl font-bold tabular-nums ${
              isFinished && winner === 'p1'
                ? 'text-telemetry-volt'
                : 'text-telemetry-text-primary'
            }`}
          >
            {currentScore.split('–')[0] ?? '0'}
          </p>
        </div>

        <div className="text-center">
          <p className="font-mono text-sm text-telemetry-text-muted">
            {isFinished ? 'Final' : `Atualizado há ${elapsedSec}s`}
          </p>
          <p className="font-mono text-lg text-telemetry-text-muted">–</p>
        </div>

        <div className="text-right">
          <p className="font-mono text-sm text-telemetry-volt">{p2.name}</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-telemetry-volt">
            {currentScore.split('–')[1] ?? '0'}
          </p>
        </div>
      </div>

      {isFinished && (
        <p className="tab-pane-enter mt-2 text-center font-mono text-xs text-telemetry-volt">
          {winnerName} venceu · {finalScore}
        </p>
      )}
    </div>
  );
}
