/**
 * game-data
 *
 * Character/weapon/echo static data + per-character mechanics (skill multipliers,
 * cancel timings, trigger rules).
 *
 * STATUS: placeholder only. We are waiting on a reply from jjc-astra
 * (https://github.com/jjc-astra/wuwa-calc-data/issues/1) before vendoring any of
 * their actual data files into this repo. Until then, this package only defines
 * the shapes, backed by a handful of hand-typed fixtures for local dev/testing
 * (see src/fixtures.ts) — never commit third-party data here before that's resolved.
 */

export interface CharacterBaseStats {
  rarity: 4 | 5;
  weaponType: 'Sword' | 'Broadblade' | 'Pistols' | 'Gauntlets' | 'Rectifier' | 'Bow';
  element: 'Aero' | 'Fusion' | 'Electro' | 'Spectro' | 'Havoc' | 'Glacio';
  baseAtk: number;
  baseHp: number;
  baseDef: number;
  baseCritRate: number;
  baseCritDmg: number;
  maxEnergy: number;
}

/**
 * One scored action in a character's kit (a basic attack hit, a skill cast, etc).
 * Mirrors the shape used by wuwa-calc-data's mechanics/characters/*.json files —
 * see that repo's README for the authoritative definition once we're allowed to
 * depend on it.
 */
export interface SkillAction {
  name: string;
  category: 'Basic Attack' | 'Skill' | 'Liberation' | 'Intro' | 'Outro' | 'Echo';
  /** Percentage motion-value multipliers, one per hit in this action */
  hitMults: number[];
  /** Frame at which this action can be canceled into the next */
  cancelFrame?: number;
  actionDurationFrames?: number;
}

export interface CharacterMechanics {
  characterName: string;
  actions: SkillAction[];
}

export function getCharacterBaseStats(_name: string): CharacterBaseStats {
  throw new Error('getCharacterBaseStats: game-data not vendored yet (pending license reply)');
}

export function getCharacterMechanics(_name: string): CharacterMechanics {
  throw new Error('getCharacterMechanics: game-data not vendored yet (pending license reply)');
}
