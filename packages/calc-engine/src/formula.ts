/**
 * The single-hit damage formula. This part is public, community-documented
 * knowledge (cross-checked across multiple independent Chinese and English
 * sources — see conversation history), not anything specific to jjc-astra's
 * data, so it's safe to implement ourselves from scratch.
 *
 * total = baseAtk * skillMultiplier * (1 + dmgBonus) * critMult * defMult * resMult
 *
 * NOTE on defMult: sources disagree on the exact shape (one gives it in terms of
 * the enemy's raw defense stat, another purely in terms of level difference).
 * The formula below follows the "raw defense stat" version. This has NOT been
 * validated against a known real in-game number yet — treat it as a first draft
 * and re-verify once we have a concrete rotation we can cross-check against a
 * trusted calculator's single-hit breakdown.
 */

export interface HitInputs {
  /** Character's final ATK (base + weapon + % bonuses), already resolved */
  atk: number;
  /** This hit's motion-value multiplier, e.g. 0.6253 for 62.53% */
  skillMultiplier: number;
  /** Sum of all applicable %-type damage bonuses (elemental dmg%, skill dmg%, etc), as a fraction */
  dmgBonus: number;
  critRate: number; // 0-1
  critDmg: number; // e.g. 1.5 for +150%
  attackerLevel: number;
  enemyDefense: number;
  enemyResistance: number; // 0-1, can go negative (shred) per community notes
}

export function expectedCritMultiplier(critRate: number, critDmg: number): number {
  const clampedRate = Math.min(Math.max(critRate, 0), 1);
  return clampedRate * critDmg + (1 - clampedRate);
}

export function defenseMultiplier(enemyDefense: number, attackerLevel: number): number {
  return 1 - enemyDefense / (enemyDefense + 800 + 8 * attackerLevel);
}

export function resistanceMultiplier(enemyResistance: number): number {
  return 1 - enemyResistance;
}

/** Expected damage for one hit (crit averaged, not rolled). */
export function calculateHitDamage(inputs: HitInputs): number {
  const critMult = expectedCritMultiplier(inputs.critRate, inputs.critDmg);
  const defMult = defenseMultiplier(inputs.enemyDefense, inputs.attackerLevel);
  const resMult = resistanceMultiplier(inputs.enemyResistance);
  return (
    inputs.atk *
    inputs.skillMultiplier *
    (1 + inputs.dmgBonus) *
    critMult *
    defMult *
    resMult
  );
}
