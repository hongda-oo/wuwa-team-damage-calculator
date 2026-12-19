import type { CandidateTeam } from '@wuwacalc/team-optimizer';
import type { RoundConfig } from '@wuwacalc/matrix-data';

export interface ScheduledRound {
  round: number;
  team: CandidateTeam;
  expectedClearTimeSeconds: number;
  cleared: boolean;
}

/**
 * Given the player's already-built optimal team(s) and the round-by-round boss
 * HP (round 1-10, user-supplied each cycle for Singularity Expansion), decides
 * which team goes into which round and in what order.
 *
 * OPEN QUESTION (blocks picking the right algorithm — need an answer before this
 * can be implemented for real): in Singularity Expansion, can the same team be
 * reused across multiple rounds, or does each round need a distinct team the way
 * Stability Protocol works (max 3 teams, no character reuse except healer)? That
 * changes this from "assignment problem" (distinct teams -> distinct rounds) to
 * "greedy per-round pick" (one team, reused, against escalating HP) — different
 * algorithms, so don't guess, confirm first.
 *
 * TODO: implement once (a) the reuse-rule question above is answered, and
 * (b) team-optimizer.findOptimalTeams is real.
 */
export function scheduleRounds(
  _teams: CandidateTeam[],
  _rounds: RoundConfig[],
): ScheduledRound[] {
  throw new Error('scheduleRounds: not implemented yet');
}
