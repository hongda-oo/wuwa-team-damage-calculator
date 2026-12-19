import { describe, it, expect } from 'vitest';
import { calculateHitDamage, expectedCritMultiplier, defenseMultiplier, resistanceMultiplier } from './formula';

describe('expectedCritMultiplier', () => {
  it('equals 1 at 0% crit rate regardless of crit dmg', () => {
    expect(expectedCritMultiplier(0, 3)).toBe(1);
  });

  it('equals critDmg at 100% crit rate', () => {
    expect(expectedCritMultiplier(1, 1.88)).toBeCloseTo(1.88);
  });

  it('increases monotonically with crit rate', () => {
    expect(expectedCritMultiplier(0.8, 1.5)).toBeGreaterThan(expectedCritMultiplier(0.3, 1.5));
  });
});

describe('defenseMultiplier', () => {
  it('is 1 when enemy has zero defense', () => {
    expect(defenseMultiplier(0, 90)).toBe(1);
  });

  it('decreases as enemy defense increases', () => {
    expect(defenseMultiplier(2000, 90)).toBeLessThan(defenseMultiplier(500, 90));
  });

  it('never goes negative or above 1 for realistic inputs', () => {
    const mult = defenseMultiplier(5000, 90);
    expect(mult).toBeGreaterThan(0);
    expect(mult).toBeLessThanOrEqual(1);
  });
});

describe('resistanceMultiplier', () => {
  it('is 1 at zero resistance', () => {
    expect(resistanceMultiplier(0)).toBe(1);
  });

  it('is greater than 1 for negative resistance (shred)', () => {
    expect(resistanceMultiplier(-0.2)).toBeCloseTo(1.2);
  });
});

describe('calculateHitDamage', () => {
  const baseInputs = {
    atk: 2000,
    skillMultiplier: 0.6253,
    dmgBonus: 0.3,
    critRate: 0.5,
    critDmg: 1.5,
    attackerLevel: 90,
    enemyDefense: 1200,
    enemyResistance: 0.2,
  };

  it('produces a positive finite number for reasonable inputs', () => {
    const dmg = calculateHitDamage(baseInputs);
    expect(dmg).toBeGreaterThan(0);
    expect(Number.isFinite(dmg)).toBe(true);
  });

  it('strictly increases when enemy resistance decreases', () => {
    const higherRes = calculateHitDamage({ ...baseInputs, enemyResistance: 0.4 });
    const lowerRes = calculateHitDamage({ ...baseInputs, enemyResistance: 0.0 });
    expect(lowerRes).toBeGreaterThan(higherRes);
  });

  it('strictly increases when ATK increases, all else equal', () => {
    const more = calculateHitDamage({ ...baseInputs, atk: 3000 });
    const less = calculateHitDamage({ ...baseInputs, atk: 1000 });
    expect(more).toBeGreaterThan(less);
  });
});
