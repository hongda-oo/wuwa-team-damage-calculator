/**
 * matrix-data
 *
 * Endstate Matrix (终焉矩阵) configuration for the CURRENT challenge cycle: the
 * buff circuits on offer, each boss's own buffs/resistances, and (for Singularity
 * Expansion) each round's boss HP.
 *
 * Unlike game-data, none of this is something we can pull from a public repo —
 * it changes every challenge cycle and has to come from the user. This package
 * is just the schema + a loader for a JSON config file the user edits by hand
 * each cycle (matrix-config.json, not committed with real data — see
 * matrix-config.example.json).
 */

export interface BuffCircuit {
  id: string;
  name: string;
  /** Free-text effect description until we have a structured effect DSL for these */
  effect: string;
}

export interface MatrixBoss {
  id: string;
  name: string;
  element: 'Aero' | 'Fusion' | 'Electro' | 'Spectro' | 'Havoc' | 'Glacio';
  /** Percent damage resistance per element, e.g. { Aero: 20, Fusion: -10 } */
  resistances: Partial<Record<MatrixBoss['element'], number>>;
  selfBuffs: string[];
}

/** Known structural rules, confirmed from community guides (see conversation). */
export const STABILITY_PROTOCOL_RULES = {
  maxTeams: 3,
  timeLimitSeconds: 120,
  healerMaxReuse: 2,
  pointsPerKill: 4000,
} as const;

/**
 * Stamina system (体力): each character's number of allowed uses this cycle
 * depends on which team position (1/2/3) they're slotted into, with one
 * exception per cycle. Confirmed so far, exact numbers/exceptions TBD from user:
 *   - position 1: 1 use
 *   - position 2: 1 use, EXCEPT one specific character per cycle gets 2 uses
 *   - position 3: 2 uses
 *
 * NOTE: if stamina is tracked per-character (not per-team), team-optimizer and
 * round-scheduler may need to be solved jointly rather than in two independent
 * stages — which character ends up in which round's team affects what's left
 * in the stamina pool for every other round. Don't assume the two-stage split
 * holds until this is confirmed with real numbers.
 */
export type TeamPosition = 1 | 2 | 3;

export interface StaminaBudget {
  position: TeamPosition;
  /** Usually derived from position, but overridden for the cycle's 2-stamina position-2 character */
  maxUses: number;
}

export interface StaminaException {
  characterName: string;
  position: TeamPosition;
  maxUses: number;
}

export interface StaminaConfig {
  defaultUsesByPosition: Record<TeamPosition, number>;
  exceptions: StaminaException[];
}

export interface RoundConfig {
  round: number; // 1-10 for Singularity Expansion
  bossId: string;
  bossHp: number;
}

export interface MatrixCycleConfig {
  cycleName: string;
  buffCircuits: BuffCircuit[];
  bosses: MatrixBoss[];
  /** Only populated for Singularity Expansion planning; filled in by the user. */
  rounds: RoundConfig[];
  stamina: StaminaConfig;
}

export function loadMatrixConfig(_path: string): MatrixCycleConfig {
  throw new Error('loadMatrixConfig: not implemented — needs a JSON config the user fills in each cycle');
}
