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
 * CONFIRMED (2026-12): reuse is governed by a per-character stamina budget
 * (see matrix-data's StaminaConfig), not a simple "reuse whole team or not":
 *   - position 1 characters: 1 use this cycle
 *   - position 2: 1 use, except one specific character per cycle gets 2
 *   - position 3: 2 uses
 * Exact numbers/exceptions still TBD from the user before this can be
 * implemented for real.
 *
 * ARCHITECTURE NOTE: because stamina is tracked per-character, not per-team,
 * this probably can't stay a clean two-stage pipeline (team-optimizer picks
 * fixed teams, then this module just orders them). Which character goes into
 * which round's team affects what's left in the pool for every other round, so
 * team composition and round assignment likely need to be solved jointly. Revisit
 * the team-optimizer/round-scheduler split once the full stamina rules are in.
 *
 * TODO: implement once (a) full stamina numbers are provided, and
 * (b) team-optimizer.findOptimalTeams is real.
 */
export function scheduleRounds(
  _teams: CandidateTeam[],
  _rounds: RoundConfig[],
): ScheduledRound[] {
  throw new Error('scheduleRounds: not implemented yet');
}
