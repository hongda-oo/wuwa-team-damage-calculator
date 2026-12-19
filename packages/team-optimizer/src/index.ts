import type { CharacterPanel, Roster } from '@wuwacalc/roster-ocr';
import type { MatrixCycleConfig, MatrixBoss } from '@wuwacalc/matrix-data';
import type { RotationTier, DpsResult } from '@wuwacalc/calc-engine';

export interface CandidateTeam {
  members: [CharacterPanel, CharacterPanel, CharacterPanel];
  /** Which boss this team comp is being evaluated/recommended against */
  targetBossId: string;
  /** Score for each tier — the player picks which tier they'll actually run */
  scoresByTier: Record<RotationTier, DpsResult>;
}

export interface TeamOptimizerConstraints {
  maxTeams: number; // Stability Protocol: 3
  /** A character used in one team can't be reused in another, except designated healers */
  healerMaxReuse: number;
}

/**
 * Searches the player's full roster for the best non-overlapping team(s),
 * given the current matrix's buff circuits and each boss's resistances/self-buffs.
 * This is the combinatorial-search piece (constrained assignment over the roster) —
 * tractable once calc-engine.simulateRotation actually works, since this just calls
 * that function many times over candidate team subsets and keeps the best ones.
 *
 * TODO: implement once calc-engine.simulateRotation is real (depends on game-data).
 */
export function findOptimalTeams(
  _roster: Roster,
  _matrix: MatrixCycleConfig,
  _constraints: TeamOptimizerConstraints,
): CandidateTeam[] {
  throw new Error('findOptimalTeams: not implemented yet');
}
