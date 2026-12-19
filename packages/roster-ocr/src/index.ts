/**
 * roster-ocr
 *
 * This package does NOT do pixel-level OCR itself — that runs in the Rust/Tauri
 * backend (apps/desktop/src-tauri/ocr), using the OS's native OCR (macOS Vision /
 * Windows.Media.Ocr) on screenshots the user takes of their roster, character
 * panels, and echo pages.
 *
 * This package defines the typed shape the Rust side hands back over the Tauri
 * command boundary, plus pure-TS normalization (e.g. "12.5%" -> 12.5, fuzzy-matching
 * an OCR'd echo set name against the known list) that doesn't need native code.
 */

export interface EchoSubstat {
  name: string;
  value: number;
}

export interface EchoSlot {
  /** 1-5, which of the five echo slots this is */
  slot: 1 | 2 | 3 | 4 | 5;
  echoName: string;
  mainStat: string;
  mainStatValue: number;
  substats: EchoSubstat[];
  setName: string;
}

export interface WeaponInstance {
  name: string;
  rank: 1 | 2 | 3 | 4 | 5;
  level: number;
}

export interface CharacterPanel {
  characterName: string;
  level: number;
  /** 0-6, how many resonance chain nodes are unlocked */
  resonanceChain: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  weapon: WeaponInstance;
  echoes: EchoSlot[];
  /** Final (post-echo/weapon) stats as read off the character's own stat panel */
  finalStats: {
    atk: number;
    hp: number;
    def: number;
    critRate: number;
    critDmg: number;
    energyRegen: number;
  };
}

/** The player's full account: every character they've screenshotted so far. */
export type Roster = CharacterPanel[];

/**
 * Raw text regions handed up from the Rust OCR layer for one character's panel.
 * TODO: finalize this shape once the actual Rust OCR command is wired up and we
 * know exactly what text Vision/Windows.Media.Ocr returns for each screen region.
 */
export interface RawOcrPanel {
  screenshotId: string;
  regions: Record<string, string>;
}

/**
 * Normalizes raw OCR'd text regions (e.g. "12.5%", "Lv.90") into a typed
 * CharacterPanel. Pure TS, no native deps — this is where fuzzy-matching against
 * game-data's known character/weapon/echo names should happen so OCR typos don't
 * produce an unrecognized character.
 *
 * TODO: implement once we have real RawOcrPanel samples from the Rust side.
 */
export function normalizeCharacterPanel(_raw: RawOcrPanel): CharacterPanel {
  throw new Error('normalizeCharacterPanel: not implemented yet');
}
