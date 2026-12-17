import type { MatchReplayFixture } from '@/types/replay.types';
import { MATCH_REPLAY_EVENTS_A } from './match-replay-events-a.data';
import { MATCH_REPLAY_EVENTS_B } from './match-replay-events-b.data';

/** Fonte de dados do MatchReplay (Super Tiebreak demonstrativo anonimizado). */
export const MATCH_REPLAY_DATA: MatchReplayFixture = {
  matchId: 'cmvzzfgly000cpdwaolt9qsk4',
  formatLabel: 'Super Tiebreak',
  p1: { name: 'M***', initials: 'M' },
  p2: { name: 'S***', initials: 'S' },
  initialServer: 'p2',
  finalScore: '4–10',
  winner: 'p2',
  events: [...MATCH_REPLAY_EVENTS_A, ...MATCH_REPLAY_EVENTS_B],
};
