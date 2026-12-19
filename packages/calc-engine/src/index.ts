export * from './formula';

import type { CharacterBaseStats, CharacterMechanics } from '@wuwacalc/game-data';
import type { EchoSlot, WeaponInstance } from '@wuwacalc/roster-ocr';

export interface TeamMemberBuild {
  characterName: string;
  baseStats: CharacterBaseStats;
  mechanics: CharacterMechanics;
  weapon: WeaponInstance;
  resonanceChain: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  echoes: EchoSlot[];
}

export interface EnemyTarget {
  level: number;
  defense: number;
  resistance: number;
  hp: number;
}

/** Player-selectable difficulty: the player picks one per team, we don't auto-pick it. */
export type RotationTier = 'simple' | 'advanced' | 'high-difficulty';

export interface RotationDefinition {
  tier: RotationTier;
  /** Ordered list of actions across the team, e.g. "Qingxiao Liberation", "swap to Denia" */
  actionSequence: string[];
}

/** Mirrors the shape of real wuwa-calc-data results (openerDps/firstLoopDps/...). */
export interface DpsResult {
  openerDps: number;
  firstLoopDps: number;
  avgLoopDps: number;
  twoMinDps: number;
}

/**
 * Full rotation simulation: steps through a RotationDefinition frame-by-frame
 * against an EnemyTarget, using each team member's CharacterMechanics
 * (hitMults, cancelFrame, triggerRule) to resolve damage per calculateHitDamage.
 *
 * TODO: this is the real meat of the engine and depends on game-data actually
 * being vendored (pending jjc-astra's reply). Port the timeline-stepping logic
 * from wuwa-calc-site's TimelineEngine.ts/CombatCalculator.ts (MIT-licensed, so
 * fine to port directly) once that's unblocked.
 */
export function simulateRotation(
  _team: TeamMemberBuild[],
  _enemy: EnemyTarget,
  _rotation: RotationDefinition,
): DpsResult {
  throw new Error('simulateRotation: not implemented yet');
}
